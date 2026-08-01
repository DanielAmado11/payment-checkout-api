// import {
//   BadRequestException,
//   Inject,
//   Injectable,
//   NotFoundException,
// } from '@nestjs/common';

// import type { TransactionRepository } from 'src/domain/repositories/Transaction.repository';
// import type {
//   PaymentGateway,
//   PaymentRequest,
//   PaymentResponse,
// } from 'src/domain/ports/repositories/payment-gateway.repostory';
// import type { CustomerRepository } from 'src/domain/ports/repositories/customer.repository';
// import type { ProductRepository } from 'src/domain/ports/repositories/product.repository';
// import type { DeliveryRepository } from 'src/domain/ports/repositories/delivery.repository';
// import { DeliveryStatus } from 'src/domain/enums/delivery.enum';
// import { TransactionStatus } from 'src/domain/enums/transaction.enum';
// import { randomUUID } from 'crypto';
// import { Delivery } from 'src/domain/entities/Delivery.entity';

// @Injectable()
// export class ProcessPaymentUseCase {
//   constructor(
//     @Inject('TransactionRepository')
//     private readonly transactionRepository: TransactionRepository,

//     @Inject('PaymentGateway')
//     private readonly paymentGateway: PaymentGateway,

//     @Inject('CustomerRepository')
//     private readonly customerRepository: CustomerRepository,

//     @Inject('ProductRepository')
//     private readonly productRepository: ProductRepository,

//     @Inject('DeliveryRepository')
//     private readonly deliveryRepository: DeliveryRepository,
//   ) {}

//   async execute(
//     transactionId: string,
//     paymentData: PaymentRequest,
//     deliveryData: {
//       address: string;
//       city: string;
//       department: string;
//       postalCode: string;
//     },
//   ) {
//     // verify if exist transaction
//     const transaction =
//       await this.transactionRepository.findById(transactionId);

//     if (!transaction) {
//       throw new NotFoundException('Transaction not found');
//     }

//     if (transaction.status !== TransactionStatus.PENDING) {
//       // if that transaction is alrady finish
//       return transaction;
//     }

//     const customer = await this.customerRepository.findById(
//       transaction.customerId,
//     );

//     if (!customer) {
//       throw new NotFoundException('Customer not found');
//     }

//     let paymentResponse: PaymentResponse;
//     try {
//       paymentResponse = await this.paymentGateway.processPayment({
//         amount: transaction.total,
//         reference: transaction.reference,
//         currency: transaction.currency || 'USD', // asegúrate de tener este campo
//         cardToken: paymentData.cardToken,
//         customerEmail: customer.email,
//       });
//     } catch (error: unknown) {
//       if (error instanceof Error) {
//         throw new BadRequestException(
//           `Payment processing failed: ${error.message}`,
//         );
//       }

//       throw new BadRequestException('Payment processing failed');
//     }

//     if (paymentResponse.status === 'APPROVED') {
//       transaction.approve(paymentResponse.transactionId);
//       // dimiss the stock
//       await this.productRepository.decreaseStock(
//         transaction.productId,
//         transaction.quantity,
//       );
//       // create delivery
//       const delivery = new Delivery(
//         randomUUID(),
//         transaction.id,
//         transaction.customerId,
//         deliveryData.address,
//         deliveryData.city,
//         deliveryData.department,
//         deliveryData.postalCode,
//         DeliveryStatus.PENDING,
//       );

//       await this.deliveryRepository.create(delivery);
//     } else if (paymentResponse.status === 'DECLINED') {
//       transaction.fail(paymentResponse.transactionId ?? undefined);
//     }
//     return this.transactionRepository.update(transaction);
//   }
// }
