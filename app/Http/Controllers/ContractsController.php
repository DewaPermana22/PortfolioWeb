<?php

namespace App\Http\Controllers;

use App\Models\Client;
use App\Models\Contract;
use App\Models\Services;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

use function Laravel\Prompts\select;

class ContractsController extends Controller
{
    public function index()
    {
        $data = Contract::query()
            ->with('service')
            ->select([
                'id',
                'service_id',
                'contract_name',
                'fee',
                'start_date',
                'due_date',
                'description',
                'is_completed'
            ])
            ->get();

        return inertia('master/contracts/index', [
            'contracts' => $data
        ]);
    }

    public function create()
    {
        $clients = Client::latest()->get();
        $services = Services::latest()->get();
        return inertia('master/contracts/create', [
            'services' => $services,
            'clients' => $clients,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'contract_name' => 'required|string|max:255',
            'client_id'     => 'required|exists:clients,id',
            'start_date'    => 'required|date',
            'due_date'      => 'required|date|after_or_equal:start_date',
            'service_id'    => 'required|exists:services,id',
            'fee'           => 'required|integer|min:0',
            'description'   => 'nullable|string',
        ]);

        DB::beginTransaction();
        try {
            Contract::create([
                'contract_name'  => $validated['contract_name'],
                'client_id'      => $validated['client_id'],
                'start_date'     => $validated['start_date'],
                'due_date'       => $validated['due_date'],
                'description'    => $validated['description'] ?? null,
                'service_id'     => $validated['service_id'],
                'fee'            => $validated['fee'],
            ]);
            DB::commit();
            return redirect()->route('contracts.index')->with('success', 'Contract created successfully.');
        } catch (\Throwable $e) {
            DB::rollBack();
            return redirect()->back()
                ->withInput()
                ->with('error', 'Failed to created contract: ' . $e->getMessage());
        }
    }

    public function show($id)
    {
        $data = Contract::with(['service', 'client'])->findOrFail($id);
        return inertia('master/contracts/show', [
            'contract' => $data
        ]);
    }

    public function edit($id)
    {
        $data = Contract::with(['service', 'client'])->findOrFail($id);
        $clients = Client::latest()->get();
        $services = Services::latest()->get();
        return inertia('master/contracts/edit', [
            'contract' => $data,
            'clients' => $clients,
            'services' => $services
        ]);
    }
}
