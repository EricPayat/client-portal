import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, PlusCircle, Search } from "lucide-react";
import { saveAs } from "file-saver";

const initialClients = [
  { id: 1, name: "Juan Dela Cruz", plan: "15 Mbps", dueDate: "2025-08-15", status: "Active" },
  { id: 2, name: "Maria Santos", plan: "10 Mbps", dueDate: "2025-08-10", status: "Inactive" },
];

const statusColors = {
  Active: "bg-green-500",
  Inactive: "bg-red-500",
  Pending: "bg-yellow-500",
};

export default function ClientPortal() {
  const [clients, setClients] = useState(initialClients);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportCSV = () => {
    const csvContent = [
      ["Client Name", "Plan", "Due Date", "Status"],
      ...clients.map(c => [c.name, c.plan, c.dueDate, c.status]),
    ]
      .map(e => e.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "clients.csv");
  };

  const updateClient = (index, key, value) => {
    const updated = [...clients];
    updated[index][key] = value;
    setClients(updated);
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Client Dashboard</h1>
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Search clients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-64"
          />
          <Button variant="outline" onClick={exportCSV}>
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
        </div>
      </div>

      <Card>
        <CardContent className="overflow-x-auto p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredClients.map((client, index) => (
                <TableRow key={client.id}>
                  <TableCell>
                    <Input
                      value={client.name}
                      onChange={(e) => updateClient(index, "name", e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      value={client.plan}
                      onChange={(e) => updateClient(index, "plan", e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <Input
                      type="date"
                      value={client.dueDate}
                      onChange={(e) => updateClient(index, "dueDate", e.target.value)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-3 h-3 rounded-full ${statusColors[client.status]}`}
                      ></div>
                      <Input
                        value={client.status}
                        onChange={(e) => updateClient(index, "status", e.target.value)}
                        className="w-24"
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
