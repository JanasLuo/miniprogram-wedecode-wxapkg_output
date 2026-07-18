$gwx64_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_20 || [];
function gz$gwx64_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'closeMedicarePop'])
Z([[7],[3,'mediPopShow']])
Z([3,'ins-spec'])
Z([3,'body'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'assetItems']])
Z([[7],[3,'index']])
Z([3,'ins-pay-list'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subItemList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'subItemList']],[3,'length']],[1,0]]])
Z([3,'onMedicareClick'])
Z([[6],[[7],[3,'item']],[3,'itemDesc']])
Z([[6],[[7],[3,'item']],[3,'subItemList']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'MEDICARE']],[1,'onMedicareClick'],[1,'onNormalPayClick']])
Z([3,'ins-pay'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isDisable']],[1,'opacity: 0.4; pointer-events: none;'],[1,'']])
Z([3,'ins-title-wrap'])
Z([3,'ins-title-img'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'isDisable']]])
Z([3,'ins-right-arrow'])
Z([3,'https://p0.meituan.net/ingee/5ad20fdf4501b0395d40dae984f638771506.png'])
Z([[6],[[7],[3,'item']],[3,'desc']])
Z(z[0])
Z([3,'closeAuth'])
Z([[7],[3,'authPopShow']])
Z(z[26])
Z([3,'onToastHide'])
Z([[6],[[7],[3,'toast']],[3,'message']])
Z([[6],[[7],[3,'toast']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_20=true;
var x=['./sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_20_1()
var f3S=_mz(z,'picker-custom',['animate',0,'bind:close',1,'show',1],[],e,s,gg)
var c4S=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var h5S=_v()
_(c4S,h5S)
var o6S=function(o8S,c7S,l9S,gg){
var tAT=_n('view')
_rz(z,tAT,'class',9,o8S,c7S,gg)
var eBT=_v()
_(tAT,eBT)
if(_oz(z,10,o8S,c7S,gg)){eBT.wxVkey=1
var bCT=_mz(z,'double-channel-payment',['bind:onMedicareClick',11,'itemDesc',1,'subItemList',2],[],o8S,c7S,gg)
_(eBT,bCT)
}
else{eBT.wxVkey=2
var oDT=_mz(z,'view',['bindtap',14,'class',1,'style',2],[],o8S,c7S,gg)
var oFT=_n('view')
_rz(z,oFT,'class',17,o8S,c7S,gg)
var cHT=_mz(z,'image',['class',18,'src',1],[],o8S,c7S,gg)
_(oFT,cHT)
var fGT=_v()
_(oFT,fGT)
if(_oz(z,20,o8S,c7S,gg)){fGT.wxVkey=1
var hIT=_mz(z,'image',['class',21,'src',1],[],o8S,c7S,gg)
_(fGT,hIT)
}
fGT.wxXCkey=1
fGT.wxXCkey=3
_(oDT,oFT)
var xET=_v()
_(oDT,xET)
if(_oz(z,23,o8S,c7S,gg)){xET.wxVkey=1
}
xET.wxXCkey=1
_(eBT,oDT)
}
eBT.wxXCkey=1
eBT.wxXCkey=3
eBT.wxXCkey=3
_(l9S,tAT)
return l9S
}
h5S.wxXCkey=4
_2z(z,7,o6S,e,s,gg,h5S,'item','index','{{index}}')
_(f3S,c4S)
_(r,f3S)
var oJT=_mz(z,'picker-custom',['animate',24,'bind:close',1,'show',2],[],e,s,gg)
var cKT=_v()
_(oJT,cKT)
if(_oz(z,27,e,s,gg)){cKT.wxVkey=1
}
cKT.wxXCkey=1
_(r,oJT)
var oLT=_mz(z,'toast',['bind:toastHide',28,'message',1,'show',2],[],e,s,gg)
_(r,oLT)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.wxml'] = [$gwx64_XC_20, './sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.wxml'];else __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.wxml'] = $gwx64_XC_20( './sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.wxml' );
	;__wxRoute = "sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.js";define("sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../../../@babel/runtime/helpers/toConsumableArray"),n=e(require("../../../../../../../sub_medicine_pages/medicine/base/owl/index.js")),s=e(require("../../../../../../../sub_medicine_pages/medicine/api/index.js")),c=s.default.WX_CHOOSE_PAY_PAGE,o=s.default.WX_CHECK_MEDICARE_PAY,d=s.default.WX_APPLY_MEDICARE_AUTH,u=/^(\d{18}|\d{17}(x|X))$/;Component({properties:{medicareDataString:{type:String,value:""},medicarePoiId:{type:String,value:""},medicarePoiIdStr:{type:String,value:""}},data:{mediPopShow:!1,authPopShow:!1,decisionTitle:"",totalAmount:"",assetItems:[],medicareName:"",medicareID:"",toast:{show:!1}},methods:{getLXMedicalInsuranceDisplayType:function(e){var t=e.extra,a=e.subItemList;try{if("false"===JSON.parse(t).visible)return 0;var r=a.reduce((function(e,t){var a=JSON.parse(t.extra).mach_template_callback_info.medicare_insurance_info.jumpOutType;return e.add(a),e}),new Set),n={WX_APPLET:1,ALIPAY:2};return i(r).reduce((function(e,t){return e+(n[t]||0)}),0)}catch(e){return}},getChoosePay:function(){var e=this;return r(t().mark((function r(){var i,s,o,d,u,p,m,h,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=e.properties,s=i.medicareDataString,o=i.medicarePoiId,t.next=4,c({wm_poi_id:o,poi_id_str:e.properties.medicarePoiIdStr,data:s});case 4:d=t.sent.data,u=d.title,p=d.totalAmount,m=d.assetItems,l=m.map((function(t){"MEDICARE"===t.type&&(h=e.getLXMedicalInsuranceDisplayType(t));var r={};try{r=JSON.parse(t.extra)}catch(e){n.default.reportError({type:"MEDInsuranceParseFail",content:e.message})}return a(a({},t),{},{isDisable:"false"===r.visible,invisibleReason:r.invisibleReason})})),e.setData({decisionTitle:u,mediPopShow:!0,totalAmount:p,assetItems:l}),e.triggerEvent("recMedicare",{lxMedicalInsuranceDisplayType:h,lxkey:"decisionView"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),e.onNormalPayClick();case 14:case"end":return t.stop()}}),r,null,[[0,11]])})))()},checkMediPay:function(){var e=this;return r(t().mark((function a(){var r,i,n,s,c,d,u,p,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=e.properties,i=r.medicareDataString,n=r.medicarePoiId,e.report("CheckPayStart"),t.next=5,o({wm_poi_id:n,poi_id_str:e.properties.medicarePoiIdStr,data:i});case 5:s=t.sent.data,e.report("CheckPaySuccess"),c=s.id_no,d=s.name,u=s.need_auth,p=d||"",m=c||"",e.setData({mediPopShow:!1,medicareName:p,medicareID:m}),e.defaultName=p,e.defaultID=m,u?(e.setData({authPopShow:!0}),e.triggerEvent("recMedicare","authView")):e.triggerEvent("medicarePay"),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(0),e.report("CheckPayFail",t.t0),e.toasts(t.t0.msg||"您的网络好像不太给力，请稍后再试～");case 20:case"end":return t.stop()}}),a,null,[[0,16]])})))()},applyMediAuth:function(){var e=this;return r(t().mark((function a(){var r,i,n,s;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=e.data,i=r.medicareID,n=r.medicareName,s={wm_poi_id:e.properties.medicarePoiId,name:n,identity_card_no:i,poi_id_str:e.properties.medicarePoiIdStr},e.report("AuthStart"),t.next=6,d(s);case 6:e.report("AuthSuccess"),e.setData({authPopShow:!1}),e.triggerEvent("medicarePay"),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(0),e.report("AuthFail",t.t0),e.toasts(t.t0.msg||"您的网络好像不太给力，请稍后再试～"),e.setData({medicareID:"",medicareName:""});case 16:case"end":return t.stop()}}),a,null,[[0,11]])})))()},onMedicareClick:function(e){var t=e.detail;this.checkMediPay();var a="number"==typeof t?t:void 0;this.triggerEvent("recMedicare",{pay_type:a,lxkey:"mPay"})},onNormalPayClick:function(){this.setData({mediPopShow:!1}),this.triggerEvent("normalPay")},closeMedicarePop:function(){this.setData({mediPopShow:!1})},closeAuth:function(){this.setData({authPopShow:!1})},onNameInput:function(e){var t=e.detail.value;this.setData({medicareName:t})},onIdCardInput:function(e){var t=e.detail.value;this.setData({medicareID:t}),this.isIdCardValid=u.test(t)},isUnchanged:function(){var e=this.data,t=e.medicareName,a=e.medicareID;return t===this.defaultName&&a===this.defaultID},onInputFocus:function(){this.isUnchanged()&&this.setData({medicareName:"",medicareID:""})},isInfoValid:function(){return this.data.medicareName?!!this.isIdCardValid||(this.toasts("请填写正确身份证号"),!1):(this.toasts("请填写姓名"),!1)},isInfoEmpty:function(){return!this.data.medicareName||!this.data.medicareID},submitAuth:function(){if(this.isUnchanged()&&!this.isInfoEmpty())return this.setData({authPopShow:!1}),void this.triggerEvent("medicarePay");this.isInfoValid()&&(this.applyMediAuth(),this.triggerEvent("recMedicare","auth"))},toasts:function(e){this.setData({toast:{show:!0,message:e}})},onToastHide:function(){this.setData({toast:{show:!1}})},report:function(e,t){n.default.reportMetric("MED".concat("WX","MEDMedicare").concat(e),"",t?{exp_code:t.code||-999,exp_msg:t.message}:{})}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.js'});require("sub_medicine2/medicine2/pages/wmp/order/preview/drug-medicare/index.js");