import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Database() {
  const [selectedTable, setSelectedTable] = useState('users');

  const mockTables = [
    { name: 'users', rows: 1247, icon: 'fas fa-users' },
    { name: 'projects', rows: 89, icon: 'fas fa-folder' },
    { name: 'chat_messages', rows: 5432, icon: 'fas fa-comments' },
  ];

  const mockUserData = [
    {
      id: '1',
      name: 'Tarun Singh',
      email: 'tarun@example.com',
      role: 'Admin',
      created: '2023-12-01',
      status: 'active'
    },
    {
      id: '2',
      name: 'Alex Chen',
      email: 'alex@example.com',
      role: 'Developer',
      created: '2023-12-02',
      status: 'active'
    },
    {
      id: '3',
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      role: 'Designer',
      created: '2023-12-03',
      status: 'inactive'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2" data-testid="text-page-title">Database Management</h1>
          <p className="text-muted-gray">Manage your Supabase tables and data</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" data-testid="button-import-data">
            <i className="fas fa-upload mr-2"></i>
            Import
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-green-600" data-testid="button-create-table">
                <i className="fas fa-plus mr-2"></i>
                New Table
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Table</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input placeholder="Table name" data-testid="input-table-name" />
                <div className="text-center py-4">
                  <p className="text-muted-gray">Advanced table creation features would be implemented here</p>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <Button>Create Table</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Tables Sidebar */}
        <div className="col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Tables</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockTables.map((table) => (
                  <Button
                    key={table.name}
                    variant={selectedTable === table.name ? "default" : "ghost"}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setSelectedTable(table.name)}
                    data-testid={`button-table-${table.name}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center space-x-2">
                        <i className={`${table.icon} text-sm`}></i>
                        <span>{table.name}</span>
                      </div>
                      <span className="text-xs text-muted-gray">{table.rows}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Table Data */}
        <div className="col-span-9">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle data-testid="text-current-table">{selectedTable}</CardTitle>
                  <p className="text-sm text-muted-gray mt-1">
                    {selectedTable === 'users' && "User account information and profiles"}
                    {selectedTable === 'projects' && "Project data and metadata"}
                    {selectedTable === 'chat_messages' && "AI chat conversation history"}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button size="sm" data-testid="button-add-row">
                    Add Row
                  </Button>
                  <Button variant="outline" size="sm" data-testid="button-view-schema">
                    Schema
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {selectedTable === 'users' && (
                <div className="space-y-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Created</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockUserData.map((user) => (
                        <TableRow key={user.id} data-testid={`row-user-${user.id}`}>
                          <TableCell className="font-mono text-sm">{user.id}</TableCell>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge 
                              variant="outline"
                              className={
                                user.role === 'Admin' ? 'bg-green-50 text-green-700 border-green-200' :
                                user.role === 'Developer' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                'bg-purple-50 text-purple-700 border-purple-200'
                              }
                            >
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              variant={user.status === 'active' ? 'default' : 'secondary'}
                              className={user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                            >
                              {user.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm text-muted-gray">{user.created}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm" data-testid={`button-edit-user-${user.id}`}>
                                <i className="fas fa-edit text-primary"></i>
                              </Button>
                              <Button variant="ghost" size="sm" data-testid={`button-delete-user-${user.id}`}>
                                <i className="fas fa-trash text-red-500"></i>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  {/* Pagination */}
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-gray" data-testid="text-pagination-info">
                      Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
                      <span className="font-medium">1,247</span> results
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" disabled>
                        Previous
                      </Button>
                      <Button size="sm">1</Button>
                      <Button variant="outline" size="sm">2</Button>
                      <Button variant="outline" size="sm">3</Button>
                      <Button variant="outline" size="sm">
                        Next
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {selectedTable === 'projects' && (
                <div className="text-center py-12">
                  <i className="fas fa-folder text-4xl text-gray-300 mb-4"></i>
                  <h3 className="text-lg font-medium text-gray-700 mb-2">Projects Table</h3>
                  <p className="text-muted-gray">89 project records would be displayed here</p>
                </div>
              )}

              {selectedTable === 'chat_messages' && (
                <div className="text-center py-12">
                  <i className="fas fa-comments text-4xl text-gray-300 mb-4"></i>
                  <h3 className="text-lg font-medium text-gray-700 mb-2">Chat Messages Table</h3>
                  <p className="text-muted-gray">5,432 chat message records would be displayed here</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
