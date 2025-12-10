import { Injectable } from '@nestjs/common';
import { Id } from './id.entity';

export const TIMESTAMP_START_POINT = 1758643200000;

class SequenceNumberGenerator {
  private lastTimestamp = 0;
  private sequence = 0;

  next(): number {
    const now = Date.now();
    if (now === this.lastTimestamp) {
      this.sequence += 1;
    } else {
      this.lastTimestamp = now;
      this.sequence = 0;
    }
    return this.sequence;
  }
}

@Injectable()
export class IdService {
  private sequenceNumberGenerator = new SequenceNumberGenerator();
  generateId(): Id {
    const timestamp = Date.now() - TIMESTAMP_START_POINT;
    const dataCenterId = Number(process.env.DATA_CENTER_NUMBER || 0);
    const machineId = Number(process.env.MACHINE_NUMBER || 0);
    const sequenceNumber = this.sequenceNumberGenerator.next();

    const binary =
      '0' +
      timestamp.toString(2).padStart(41, '0') +
      dataCenterId.toString(2).padStart(1, '0') +
      machineId.toString(2).padStart(1, '0') +
      sequenceNumber.toString(2).padStart(4, '0');
    const decimal = parseInt(binary, 2);

    return { binary, decimal };
  }

  getIdTimestamp(id: Id): number {
    const binary = id.binary;
    const timestampBinary = binary.slice(1, 42);
    const timestamp = parseInt(timestampBinary, 2) + TIMESTAMP_START_POINT;
    return timestamp;
  }
}
