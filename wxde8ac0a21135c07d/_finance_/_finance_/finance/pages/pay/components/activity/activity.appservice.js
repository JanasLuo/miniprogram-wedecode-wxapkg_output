$gwx8_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_2 || [];
function gz$gwx8_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'discount_container'])
Z([[7],[3,'subMoneyStatus']])
Z([[7],[3,'discountRuleStatus']])
Z([[7],[3,'realPayStatus']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_2=true;
var x=['./finance/pages/pay/components/activity/activity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_2_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_n('view')
var o6=_n('view')
_rz(z,o6,'class',1,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o6,c8)
if(_oz(z,3,e,s,gg)){c8.wxVkey=1
}
f7.wxXCkey=1
c8.wxXCkey=1
_(o4,o6)
var x5=_v()
_(o4,x5)
if(_oz(z,4,e,s,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
_(b3,o4)
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance/pages/pay/components/activity/activity.wxml'] = [$gwx8_XC_2, './finance/pages/pay/components/activity/activity.wxml'];else __wxAppCode__['finance/pages/pay/components/activity/activity.wxml'] = $gwx8_XC_2( './finance/pages/pay/components/activity/activity.wxml' );
	;__wxRoute = "finance/pages/pay/components/activity/activity";__wxRouteBegin = true;__wxAppCurrentFile__="finance/pages/pay/components/activity/activity.js";define("finance/pages/pay/components/activity/activity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../utils/getHost.js").getQrcodeHost,i=require("../../../../utils/appId.js").MT_LIFE_APPID,s=require("../../../../utils/math.js"),e=s.formatMoney,n=s.convertAmount,o=s.convertToCent,u=s.moneySub,a=31;Component({properties:{money:{type:String,observer:function(t){if(this.discountCompute(),t.length){this.setData({realPayStatus:!0,discountRuleStatus:!1});var i=this.subActivity;i&&i.activityList&&i.activityList.length>0&&this.setData({subMoneyStatus:!0})}else this.setData({realPayStatus:!1,subMoneyStatus:!1,discountRuleStatus:!0})}}},data:{subMoneyStatus:!1,subMoneyText:"",discountRuleStatus:!1,discountRulesText:"",realPayStatus:!1,realPay:"",marketingInfoList:[],isShow:!1},methods:{getActivityInfo:function(s){var e=s.poi,n=s.openId,o=this;wx.request({url:t("getActivityInfo"),data:{from:1,openId:n,poiId:e.poiId,appId:i},method:"POST",success:function(t){if(t&&t.data&&0===t.data.code){var i=t.data.data.poiActivityInfo;i&&"{}"!==JSON.stringify(i)&&(o.setData({isShow:!0}),o.initActivityInfo(t.data.data))}}})},initActivityInfo:function(t){var i=t.poiActivityInfo||{};(this.subActivity={id:i.id||"",restBudget:i.restBudget,activityList:i.activityRuleList||[]},i&&i.id&&this.subActivity.activityList.length)&&(this.setData({discountRulesText:this.showDiscountRules(this.subActivity.activityList)}),(this.data.money||"").length<=0?this.setData({discountRuleStatus:!0}):(this.setData({subMoneyStatus:!0}),this.discountCompute()))},showDiscountRules:function(t){var i="";return t.sort((function(t,i){return t.payAmount-i.payAmount})).forEach((function(t){i+="满".concat(n(t.payAmount),"减").concat(n(t.discountAmount))})),i},discountCompute:function(){this.marketingInfoList=[],this.subInfo=this.subMoneyHandle()||{},this.changeCouponText(),this.setData({marketingInfoList:this.marketingInfoList.filter((function(t){return!!t.discountAmount}))})},subMoneyHandle:function(){var t=this.data.money||"",i={ruleId:"",subMoney:0,currentPayAmount:0,resultMoney:t};this.setData({realPay:t});for(var s=this.subActivity||{},e=s.id,r=s.activityList,c=void 0===r?[]:r,y=s.restBudget,d=void 0===y?0:y,h=o(t),l=0;l<c.length;l++){var m=c[l]||{},v=m.payAmount,f=m.discountAmount,b=m.discountMaxAmount;if(!isNaN(h)&&!isNaN(v)&&!isNaN(f)&&v<=h){var p=f;1===m.discountType&&(p=Math.round(Math.floor(h/v)*f)),(p=Math.min(p,parseInt(b)||0))>d&&(p=0),((p=Number(n(p)))>i.subMoney||p>0&&p===i.subMoney&&v>i.currentPayAmount)&&(i.ruleId=m.ruleId,i.subMoney=p,i.currentPayAmount=n(v))}}return this.marketingInfoList.push({marketingType:a,useMarketingAssets:String(o(i.subMoney)),discountAmount:Number(o(i.subMoney)),marketingOrderId:"",discountExt:{poiActivityId:e,ruleId:i.ruleId},displayText:"满减"}),i.resultMoney=u(t,i.subMoney),this.setData({realPay:i.resultMoney}),i.subMoney=i.subMoney.toString(),i},changeCouponText:function(){var t=this.subInfo;this.setData({subMoneyText:"".concat(t&&t.subMoney&&e(t.subMoney)||0),realPay:e(this.data.realPay)||0})}}});
},{isPage:false,isComponent:true,currentFile:'finance/pages/pay/components/activity/activity.js'});require("finance/pages/pay/components/activity/activity.js");