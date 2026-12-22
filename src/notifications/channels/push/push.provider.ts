export type PushMessage = {
  token: string;
  title: string;
  body: string;
};

export abstract class PushProvider {
  abstract send(message: PushMessage): Promise<void>;
}