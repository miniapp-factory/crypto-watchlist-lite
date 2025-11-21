"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";

type Asset = {
  id: number;
  name: string;
  notes?: string;
};

export default function Watchlist() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editAsset, setEditAsset] = useState<Asset | null>(null);
  const [editNotes, setEditNotes] = useState("");

  const addAsset = () => {
    if (!name.trim()) return;
    const newAsset: Asset = {
      id: Date.now(),
      name: name.trim(),
      notes: notes.trim() || undefined,
    };
    setAssets((prev) => [...prev, newAsset]);
    setName("");
    setNotes("");
  };

  const removeAsset = (id: number) => {
    setAssets((prev) => prev.filter((a) => a.id !== id));
  };

  const openEdit = (asset: Asset) => {
    setEditAsset(asset);
    setEditNotes(asset.notes ?? "");
    setEditOpen(true);
  };

  const saveEdit = () => {
    if (!editAsset) return;
    setAssets((prev) =>
      prev.map((a) =>
        a.id === editAsset.id
          ? { ...a, notes: editNotes.trim() || undefined }
          : a
      )
    );
    setEditOpen(false);
    setEditAsset(null);
    setEditNotes("");
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Token name (e.g., BTC)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Input
          placeholder="Notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
        <Button onClick={addAsset}>Add to Watchlist</Button>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Asset</TableHead>
            <TableHead>Notes</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {assets.map((asset) => (
            <TableRow key={asset.id}>
              <TableCell>{asset.name}</TableCell>
              <TableCell>{asset.notes ?? "-"}</TableCell>
              <TableCell className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => openEdit(asset)}
                >
                  Edit Notes
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => removeAsset(asset.id)}
                >
                  Remove
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Notes for {editAsset?.name}</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            <Input
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
              placeholder="Enter new notes"
            />
          </DialogDescription>
          <div className="flex justify-end gap-2 mt-4">
            <DialogClose>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={saveEdit}>Save</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
