
mixin (
  openAIApiKey : { var value : ?Text }
) {
  public query func isOpenAIConfigured() : async Bool {
    openAIApiKey.value != null;
  };

  public shared func setOpenAIApiKey(key : Text) : async () {
    openAIApiKey.value := ?key;
  };

  public shared func summarizeStudyText(text : Text) : async Text {
    ignore text;
    "AI summarization is not available. Please use the manual notes feature instead.";
  };
};
