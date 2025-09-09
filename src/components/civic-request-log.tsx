"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableCaption,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import type { ServiceRequest, Status } from "@/types";
import { Statuses } from "@/types";
import { format } from "date-fns";

type CivicRequestLogProps = {
  requests: ServiceRequest[];
  onStatusChange: (id: string, status: Status) => void;
  onDelete: (id: string) => void;
};

export function CivicRequestLog({ requests, onStatusChange, onDelete }: CivicRequestLogProps) {
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle>My Service Requests</CardTitle>
        <CardDescription>A log of all your submitted requests.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          <Table>
            <TableCaption className="mt-4">
              {requests.length === 0 ? "No service requests have been logged yet." : `You have logged ${requests.length} request(s).`}
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[150px]">Date Submitted</TableHead>
                <TableHead>Request Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Reference #</TableHead>
                <TableHead className="w-[180px]">Status</TableHead>
                <TableHead className="text-right w-[100px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requests.map((request) => (
                <TableRow key={request.id} className="transition-all duration-300">
                  <TableCell>{format(request.date, "PP")}</TableCell>
                  <TableCell className="font-medium">{request.type}</TableCell>
                  <TableCell>{request.location}</TableCell>
                  <TableCell className="text-muted-foreground">{request.reference || "N/A"}</TableCell>
                  <TableCell>
                    <Select
                      value={request.status}
                      onValueChange={(value: Status) => onStatusChange(request.id, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Set status" />
                      </SelectTrigger>
                      <SelectContent>
                        {Statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            {status}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" aria-label="Delete request">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete your service request for "{request.type}" at {request.location}.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(request.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
