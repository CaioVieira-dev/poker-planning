import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/frontend/components/ui/dialog";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useCallback, useEffect, useState } from "react";
import { usePokerGameContext } from "./PokerGameContext";
import { MAX_PLAYER_NAME_LENGTH } from "@/shared/poker-constants";

export function EnterPoker() {
  const { connectToGame, playerId, game, manualReconnect, isPlayerOnGame } =
    usePokerGameContext();
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  const enterOrCreateRoom = useCallback(() => {
    connectToGame({
      playerName: name.trim().slice(0, MAX_PLAYER_NAME_LENGTH),
      gameId: room,
    });
  }, [connectToGame, name, room]);

  const reset = useCallback(() => {
    setName("");
    setRoom("");
  }, []);

  useEffect(() => {
    const match = window.location.pathname.match(/^\/rooms\/([a-zA-Z0-9_-]+)/);
    if (match) {
      setRoom(match[1]);
    }
  }, []);

  if (playerId && isPlayerOnGame) {
    return <></>;
  }

  if (isPlayerOnGame) {
    <Button onClick={manualReconnect}>Reconectar</Button>;
  }

  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Entrar</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Entrar</DialogTitle>
            <DialogDescription>
              Entre em uma sala de poker ou crie uma nova sala ao entrar sem
              preencher a sala.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="name">Nome na sala</Label>
                <span className="text-muted-foreground text-xs">
                  {name.length}/{MAX_PLAYER_NAME_LENGTH}
                </span>
              </div>
              <Input
                id="name"
                name="name"
                maxLength={MAX_PLAYER_NAME_LENGTH}
                onChange={(e) =>
                  setName(e.target.value.slice(0, MAX_PLAYER_NAME_LENGTH))
                }
                value={name}
                // defaultValue="Pedro Duarte" //TODO: adicionar sugestão de nome aleatorio
              />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="room">Sala</Label>
              <Input
                id="room"
                name="room"
                value={room}
                placeholder="Identificador da sala..."
                onChange={(e) => setRoom(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" onClick={reset}>
                Cancelar
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button type="submit" onClick={enterOrCreateRoom}>
                Entrar!
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <div className="text-muted-foreground mt-4 text-sm">
        {(game?.players?.length ?? 0 > 0)
          ? ' Você está assistindo ao poker! Clique em "Entrar" e junte-se a sala'
          : ""}
      </div>
    </>
  );
}
