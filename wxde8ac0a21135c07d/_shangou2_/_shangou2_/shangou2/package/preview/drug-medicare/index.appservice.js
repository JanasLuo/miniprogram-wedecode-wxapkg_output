$gwx58_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_41 || [];
function gz$gwx58_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_41_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_41=true;
var x=['./shangou2/package/preview/drug-medicare/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_41_1()
var xS1=_mz(z,'picker-custom',['animate',0,'bind:close',1,'show',1],[],e,s,gg)
var oT1=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var fU1=_v()
_(oT1,fU1)
var cV1=function(oX1,hW1,cY1,gg){
var l11=_n('view')
_rz(z,l11,'class',9,oX1,hW1,gg)
var a21=_v()
_(l11,a21)
if(_oz(z,10,oX1,hW1,gg)){a21.wxVkey=1
var t31=_mz(z,'async-double-channel-payment',['bind:onMedicareClick',11,'itemDesc',1,'subItemList',2],[],oX1,hW1,gg)
_(a21,t31)
}
else{a21.wxVkey=2
var e41=_mz(z,'view',['bindtap',14,'class',1,'style',2],[],oX1,hW1,gg)
var o61=_n('view')
_rz(z,o61,'class',17,oX1,hW1,gg)
var o81=_mz(z,'image',['class',18,'src',1],[],oX1,hW1,gg)
_(o61,o81)
var x71=_v()
_(o61,x71)
if(_oz(z,20,oX1,hW1,gg)){x71.wxVkey=1
var f91=_mz(z,'image',['class',21,'src',1],[],oX1,hW1,gg)
_(x71,f91)
}
x71.wxXCkey=1
x71.wxXCkey=3
_(e41,o61)
var b51=_v()
_(e41,b51)
if(_oz(z,23,oX1,hW1,gg)){b51.wxVkey=1
}
b51.wxXCkey=1
_(a21,e41)
}
a21.wxXCkey=1
a21.wxXCkey=3
a21.wxXCkey=3
_(cY1,l11)
return cY1
}
fU1.wxXCkey=4
_2z(z,7,cV1,e,s,gg,fU1,'item','index','{{index}}')
_(xS1,oT1)
_(r,xS1)
var c01=_mz(z,'picker-custom',['animate',24,'bind:close',1,'show',2],[],e,s,gg)
var hA2=_v()
_(c01,hA2)
if(_oz(z,27,e,s,gg)){hA2.wxVkey=1
}
hA2.wxXCkey=1
_(r,c01)
var oB2=_mz(z,'toast',['bind:toastHide',28,'message',1,'show',2],[],e,s,gg)
_(r,oB2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/package/preview/drug-medicare/index.wxml'] = [$gwx58_XC_41, './shangou2/package/preview/drug-medicare/index.wxml'];else __wxAppCode__['shangou2/package/preview/drug-medicare/index.wxml'] = $gwx58_XC_41( './shangou2/package/preview/drug-medicare/index.wxml' );
	;__wxRoute = "shangou2/package/preview/drug-medicare/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/package/preview/drug-medicare/index.js";define("shangou2/package/preview/drug-medicare/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/toConsumableArray"),s=e(require("../../../../shangou/utils/business/errorInfoReport.js")),n=require("../../../../shangou/api/index.js"),o=n.getChoosePayPage,c=n.checkMedicarePay,d=n.applyMedicareAuth,u=/^(\d{18}|\d{17}(x|X))$/;Component({properties:{medicareDataString:{type:String,value:""},medicarePoiId:{type:String,value:""},medicarePoiIdStr:{type:String,value:""}},data:{mediPopShow:!1,authPopShow:!1,decisionTitle:"",totalAmount:"",assetItems:[],medicareName:"",medicareID:"",toast:{show:!1}},methods:{getLXMedicalInsuranceDisplayType:function(e){var t=e.extra,a=e.subItemList;try{if("false"===JSON.parse(t).visible)return 0;var r=a.reduce((function(e,t){var a=JSON.parse(t.extra).mach_template_callback_info.medicare_insurance_info.jumpOutType;return e.add(a),e}),new Set),s={WX_APPLET:1,ALIPAY:2};return i(r).reduce((function(e,t){return e+(s[t]||0)}),0)}catch(e){return}},getChoosePay:function(){var e=this;return r(t().mark((function r(){var i,n,c,d,u,p,m,h,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=e.properties,n=i.medicareDataString,c=i.medicarePoiId,t.next=4,o({wm_poi_id:c,poi_id_str:e.properties.medicarePoiIdStr,data:JSON.parse(n||"{}")});case 4:d=t.sent,u=d.title,p=d.totalAmount,m=d.assetItems,l=m.map((function(t){"MEDICARE"===t.type&&(h=e.getLXMedicalInsuranceDisplayType(t));var r={};try{r=JSON.parse(t.extra)}catch(e){s.default.reportErrorInfo("MEDInsuranceParseFail",e.message)}return a(a({},t),{},{isDisable:"false"===r.visible,invisibleReason:r.invisibleReason})})),e.setData({decisionTitle:u,mediPopShow:!0,totalAmount:p,assetItems:l}),e.triggerEvent("recMedicare",{lxMedicalInsuranceDisplayType:h,lxkey:"decisionView"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),e.onNormalPayClick();case 14:case"end":return t.stop()}}),r,null,[[0,11]])})))()},checkMediPay:function(){var e=this;return r(t().mark((function a(){var r,i,s,n,o,d,u,p,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=e.properties,i=r.medicareDataString,s=r.medicarePoiId,e.report("CheckPayStart"),t.next=5,c({wm_poi_id:s,poi_id_str:e.properties.medicarePoiIdStr,data:JSON.parse(i||"{}")});case 5:n=t.sent,e.report("CheckPaySuccess"),o=n.id_no,d=n.name,u=n.need_auth,p=d||"",m=o||"",e.setData({mediPopShow:!1,medicareName:p,medicareID:m}),e.defaultName=p,e.defaultID=m,u?(e.setData({authPopShow:!0}),e.triggerEvent("recMedicare","authView")):e.triggerEvent("medicarePay"),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(0),e.report("CheckPayFail",t.t0),e.toasts(t.t0.msg||"您的网络好像不太给力，请稍后再试～");case 20:case"end":return t.stop()}}),a,null,[[0,16]])})))()},applyMediAuth:function(){var e=this;return r(t().mark((function a(){var r,i,s,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,r=e.data,i=r.medicareID,s=r.medicareName,n={wm_poi_id:e.properties.medicarePoiId,name:s,identity_card_no:i,poi_id_str:e.properties.medicarePoiIdStr},e.report("AuthStart"),t.next=6,d(n);case 6:e.report("AuthSuccess"),e.setData({authPopShow:!1}),e.triggerEvent("medicarePay"),t.next=16;break;case 11:t.prev=11,t.t0=t.catch(0),e.report("AuthFail",t.t0),e.toasts(t.t0.msg||"您的网络好像不太给力，请稍后再试～"),e.setData({medicareID:"",medicareName:""});case 16:case"end":return t.stop()}}),a,null,[[0,11]])})))()},onMedicareClick:function(e){var t=e.detail;this.checkMediPay();var a="number"==typeof t?t:void 0;this.triggerEvent("recMedicare",{pay_type:a,lxkey:"mPay"})},onNormalPayClick:function(){this.setData({mediPopShow:!1}),this.triggerEvent("normalPay")},closeMedicarePop:function(){this.setData({mediPopShow:!1})},closeAuth:function(){this.setData({authPopShow:!1})},onNameInput:function(e){var t=e.detail.value;this.setData({medicareName:t})},onIdCardInput:function(e){var t=e.detail.value;this.setData({medicareID:t}),this.isIdCardValid=u.test(t)},isUnchanged:function(){var e=this.data,t=e.medicareName,a=e.medicareID;return t===this.defaultName&&a===this.defaultID},onInputFocus:function(){this.isUnchanged()&&this.setData({medicareName:"",medicareID:""})},isInfoValid:function(){return this.data.medicareName?!!this.isIdCardValid||(this.toasts("请填写正确身份证号"),!1):(this.toasts("请填写姓名"),!1)},isInfoEmpty:function(){return!this.data.medicareName||!this.data.medicareID},submitAuth:function(){if(this.isUnchanged()&&!this.isInfoEmpty())return this.setData({authPopShow:!1}),void this.triggerEvent("medicarePay");this.isInfoValid()&&(this.applyMediAuth(),this.triggerEvent("recMedicare","auth"))},toasts:function(e){this.setData({toast:{show:!0,message:e}})},onToastHide:function(){this.setData({toast:{show:!1}})},report:function(e,t){s.default.raptorSetMetric("MED".concat("WX","MEDMedicare").concat(e),1,t?{exp_code:t.code||-999,exp_msg:t.message}:{})}}});
},{isPage:false,isComponent:true,currentFile:'shangou2/package/preview/drug-medicare/index.js'});require("shangou2/package/preview/drug-medicare/index.js");