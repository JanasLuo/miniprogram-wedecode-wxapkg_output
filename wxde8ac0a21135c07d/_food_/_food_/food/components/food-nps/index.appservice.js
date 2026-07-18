$gwx53_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_3 || [];
function gz$gwx53_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([[7],[3,'questionsArr']])
Z([3,'id'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_3=true;
var x=['./food/components/food-nps/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_3_1()
var cOB=_v()
_(r,cOB)
var oPB=function(aRB,lQB,tSB,gg){
var bUB=_v()
_(tSB,bUB)
if(_oz(z,3,aRB,lQB,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(tSB,oVB)
if(_oz(z,4,aRB,lQB,gg)){oVB.wxVkey=1
}
bUB.wxXCkey=1
oVB.wxXCkey=1
return tSB
}
cOB.wxXCkey=2
_2z(z,1,oPB,e,s,gg,cOB,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_3";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/components/food-nps/index.wxml'] = [$gwx53_XC_3, './food/components/food-nps/index.wxml'];else __wxAppCode__['food/components/food-nps/index.wxml'] = $gwx53_XC_3( './food/components/food-nps/index.wxml' );
	;__wxRoute = "food/components/food-nps/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/components/food-nps/index.js";define("food/components/food-nps/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../common/index.js"),i=require("../../fw/core/index.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),n="api/v1/question/query",s="api/v1/question/saveAnswer",o="https://apimeishi.meituan.com/";(0,i.MsComponent)({properties:{isOrderPage:{type:Boolean,value:!1},cid:{type:String},category:{type:String,value:"meishi"},styleSheet:{type:String,value:""},scene:{type:Number,value:0},page:{type:Number,value:0},state:{type:Number,value:0},orderId:{type:String},productId:{type:String},poiId:{type:String},poiIdEncrypt:{type:String},dealId:{type:String}},data:{changeStyle:"",score:11,heightNone:!1,showSubmitBtn:!1,questionsArr:[],answerMap:{}},lifetimes:{attached:function(){this.getQuestion()},detached:function(){this.observer&&this.observer.disconnect(),this.scoreObserver&&this.scoreObserver.disconnect()}},methods:{getBaseQueryParams:function(){var e=this.data||{},t=e.scene,i=void 0===t?0:t,r=e.page,n=void 0===r?0:r,s=e.state,o=void 0===s?0:s,a=(getApp().globalData||{}).userId;return{platform:3,userId:void 0===a?"":a,scene:i,page:n,state:o}},getQuestion:function(){var i=this;this.baseParams=this.getBaseQueryParams(),(this.baseParams||{}).userId&&t.commonUtil.request({url:o+n,data:e({},this.baseParams)}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data||{},r=t.planId,n=t.questionnaireId,s=t.questions,o=void 0===s?[]:s;i.saveAnswerParams={planId:r,questionnaireId:n},i.questions=o,i.handelQuestions()})).catch((function(e){i.$_fw.errorReport("food-nps-get-questions",e)}))},handelQuestions:function(e){var t=this,i=this.questions,r=void 0===i?[]:i;if(r&&r.length){var n=r.filter((function(i){return!!i&&(!i.condition||!i.condition.conditionContent||t.matchCondition(JSON.parse(i.condition.conditionContent),e))})),s=this.canShowSubmitBtn();this.setData({questionsArr:n,showSubmitBtn:s},(function(){if(n&&n.length){var e=(t.data||{}).isOrderPage,i=void 0!==e&&e;t.intersectionObserver(),s&&!t.hasShowSubmitBtn&&(t.hasShowSubmitBtn=!0,t.moduleView(i?"b_meishi_pq548xms_mv":"b_meishi_0toxdglx_mv")),!i&&n&&n.some((function(e){return 4===e.type}))&&!t.hasShowTextArea&&(t.hasShowTextArea=!0,t.moduleView("b_meishi_a4bmw4ry_mv"))}}))}},intersectionObserver:function(){var e=this,t=(this.data||{}).isOrderPage;this.observer||(this.observer=this.createIntersectionObserver().relativeToViewport(),this.observer.observe(t?".nps-wrap":".nps-title",(function(i){i&&i.intersectionRatio>=0&&(e.moduleView(t?"b_meishi_n03uwr10_mv":"b_meishi_uhqv87yx_mv"),e.observer.disconnect())})),t||(this.scoreObserver=this.createIntersectionObserver().relativeToViewport(),this.scoreObserver.observe(".nps-score",(function(t){t&&t.intersectionRatio>=0&&(e.moduleView("b_meishi_7vhzooi1_mv"),e.scoreObserver.disconnect())}))))},canShowSubmitBtn:function(){return!!(Object.keys(this.data.answerMap)||[]).length},eventInput:function(e){var t=(e.currentTarget||{}).dataset,i=e.detail,r=(t||{}).type,n=(i||{}).value,s=void 0===n?"":n,o={};o["answerMap[".concat(r,"]")]=s,this.setData(o)},eventClickTextArea:function(){this.data.isOrderPage||this.moduleClick("b_meishi_a4bmw4ry_mc")},eventSelectScore:function(e){var t=(e.currentTarget||{}).dataset||{},i=t.scoreIndex,r=t.type,n={};n["answerMap[".concat(r,"]")]=i,this.setData(n,(function(){})),this.handelQuestions(i),this.data.isOrderPage||this.moduleClick("b_meishi_7vhzooi1_mc")},matchCondition:function(e,t){var i=this;return Object.keys(e).every((function(r){var n=e[r];return!n||("$and"===r||"$or"===r?n["$or"===r?"some":"every"]((function(e){return i.matchCondition(e,t)})):Object.keys(n).every((function(e){return i.matchConditionsItems(n[e],e,t)})))}))},matchConditionsItems:function(e,t,i){var r=!1;if(null==e||-1===i)return r;switch(t){case"$lt":r=i<e;break;case"$lte":r=i<=e;break;case"$gt":r=i>e;break;case"$gte":r=i>=e;break;case"$in":r=Array.isArray(e)&&e.includes(i);break;case"$eq":r=e===i}return r},moduleView:function(e){t.lx.moduleView(e,this.baseLab(),this.lxPageOptions())},moduleClick:function(e){t.lx.moduleClick(e,this.baseLab(),this.lxPageOptions())},isEmpty:function(e){return null==e||""===e},eventSaveAnswer:function(){var i=this,n=this.data||{},a=n.questionsArr,d=n.answerMap,c=n.productId,u=void 0===c?0:c,h=n.poiIdEncrypt,v=void 0===h?"":h,p=n.poiId,m=void 0===p?0:p,l=n.orderId,b=void 0===l?0:l,g=n.isOrderPage,f=void 0!==g&&g;if(this.moduleClick(f?"b_meishi_pq548xms_mc":"b_meishi_0toxdglx_mc"),!this.saveIng){this.saveIng=!0;var y=[];if(!a.every((function(e){return y.push({questionId:e.id,type:e.type,text:i.isEmpty(d[e.type])?"":d[e.type]}),!(e&&e.required&&i.isEmpty(d[e.type]))})))return r.showToast({title:"请填写必填项~",icon:"none"}),void(this.saveIng=!1);t.commonUtil.request({method:"POST",type:"json",headers:{"content-type":"application/json"},url:o+s,data:e(e(e({},this.baseParams),this.saveAnswerParams),{},{answers:y,poiIdEncrypt:v,poiId:m,orderId:b,productId:u})},!0).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};200!==e.code&&i.$_fw.errorReport("food-nps-save-answer-error",e),i.hideModule()})).catch((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};i.$_fw.errorReport("food-nps-save-answer-error",e),i.hideModule()}))}},baseLab:function(){var e=this.data||{},t=e.dealId,i=e.poiId;return{deal_id:t||-999,order_id:e.orderId||-999,status:e.state||-999,poi_id:i||-999}},lxPageOptions:function(){var e=this.data||{},t=e.category,i=e.cid,r={};return r.category=t||"meishi",i&&(r.cid=i),r},hideModule:function(){var e=this;this.saveIng=!1,r.showToast({title:"感谢您的反馈!",icon:"none"}),this.setData({heightNone:!0,changeStyle:"margin-top:0rpx;margin-bottom:0rpx"},(function(){setTimeout((function(){e.setData({needHide:!0})}),600)}))}}});
},{isPage:false,isComponent:true,currentFile:'food/components/food-nps/index.js'});require("food/components/food-nps/index.js");