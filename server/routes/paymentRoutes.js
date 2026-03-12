const express = require("express");
const router = express.Router();
const Stripe = require("stripe");

const stripe = new Stripe("sk_test_51T9NlOAeER5tBs8az1GrKVVhBjZsoI6Get4lg3lgYoXE40QANB3KXBYThzwJK6roA5nyP9iC6hgDrYWOwbp8kwBi00abZdeCN8");

router.post("/method", async (req,res) => {
    try{
        const {amount} = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: "inr",
            automatic_payment_methods:{
                enabled: true
            }
        })
        res.status(200).json({clientSecret: paymentIntent.client_secret});
    } catch (e) {
    switch (e.type) {
      case 'StripeCardError':
        console.log(`A payment error occurred: ${e.message}`);
        break;
      case 'StripeInvalidRequestError':
        console.log('An invalid request occurred.');
        break;
      // Add additional case statements for other Stripe error types as needed.
      // See all error types at https://docs.stripe.com/api/errors/handling?lang=node
      default:
        if (e instanceof stripe.errors.StripeError) {
          // All other Stripe errors
          console.log(`Status: ${e.statusCode}, Code: ${e.code}, Message: ${e.message}, Request ID: ${e.requestId}`);
        } else {
          throw e;
        }
        break;
    }
  }
})

module.exports = router;
