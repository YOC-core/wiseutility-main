import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-foreground mb-8">Terms and Conditions</h1>
          
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p>
              1) These Terms and Conditions shall apply in respect of your order for the Services specified in our Order Confirmation Letter. The Order Confirmation Letter is the acceptance of your order. Until such time as your order is accepted by Us it is an invitation to treat. Except to the extent that these Terms and Conditions and any relevant quotations are varied in writing by Us, they shall constitute the entire agreement to the exclusion of all other terms and conditions.
            </p>
            
            <p>
              2) In these Terms and Conditions, the following terms shall apply:
            </p>
            <ul className="list-disc ml-6 space-y-2">
              <li>'Us' and 'We' means Wise Utility Limited (Company Number 07686267) whose registered address is The Switch, 1-7 Grove, Slough, SL1 1QP and the term 'our' shall be construed accordingly.</li>
              <li>'You' means the person whose order for Work is accepted and the term 'your' shall be construed accordingly. Where this is more than one person Your obligations under these Terms and Conditions shall be joint and several.</li>
              <li>'Contract' means the contract for Services provided by the Company.</li>
              <li>'Work' means the Services to be supplied to you in accordance with the Order Confirmation Letter and these Terms and Conditions.</li>
              <li>'Terms and Conditions' means the standard terms and conditions set out in this document and otherwise includes any special terms and conditions agreed in writing between You and Us.</li>
              <li>'Services' means those services provided by the Company.</li>
            </ul>
            
            <p>
              3) You acknowledge and understand that We act as broker for various energy suppliers and provide recommendations to You for the provision of Services by one of those suppliers (the "Company"). You further acknowledge and understand that you will be required to contract directly with the Company.
            </p>
            
            <p>
              4) You agree that in entering into this Contract You have not relied (and shall not rely) on any representation, understanding or statement made by Us (whether oral or in writing) which is not included or referred to in either these Terms and Conditions or the Order Confirmation Letter.
            </p>
            
            <p>
              5) We shall use our reasonable endeavours to ensure that the Services are provided in accordance with the Order Confirmation Letter and these Terms and Conditions.
            </p>
            
            <p>
              6) We reserve the right to make changes to these Terms and Conditions from time to time. Any changes will be posted on our website and will take effect immediately upon posting.
            </p>
            
            <p>
              7) These Terms and Conditions shall be governed by and construed in accordance with English law and any disputes arising shall be subject to the exclusive jurisdiction of the English courts.
            </p>
            
            <div className="bg-muted p-6 rounded-lg mt-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">Contact Information</h2>
              <p className="text-muted-foreground">
                <strong>Company:</strong> Wise Utility Limited<br />
                <strong>Company Number:</strong> 07686267<br />
                <strong>Registered Address:</strong> Ditton Park, Riding Court Road, Datchet,    
                Slough SL3 9LL <br />
                <strong>Phone:</strong> <a href="tel:02035423666" className="text-primary hover:underline">0203 542 3666</a>
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Terms;