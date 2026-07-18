$gwx24_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_2 || [];
function gz$gwx24_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onContractConfirm'])
Z([3,'citywideContractDialogClose'])
Z([[7],[3,'confirmBtnText']])
Z([[7],[3,'isConfirmDisable']])
Z([[7],[3,'show']])
Z([3,'noop'])
Z([3,'p-d-container'])
Z([3,'body'])
Z([3,'readServiceEnd'])
Z([3,'content'])
Z([[7],[3,'scrollToTop']])
Z([3,'true'])
Z([[6],[[7],[3,'electronicContract']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_2=true;
var x=['./pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_2_1()
var tM=_mz(z,'base-contract-dialog',['bind:onConfirmTap',0,'bind:onMongoTap',1,'confirmText',1,'isConfirmDisable',2,'show',3],[],e,s,gg)
var eN=_mz(z,'view',['catch:touchmove',5,'class',1,'slot',2],[],e,s,gg)
var bO=_mz(z,'scroll-view',['bindscrolltolower',8,'class',1,'scrollTop',2,'scrollY',3],[],e,s,gg)
var oP=_n('sfmp-html')
_rz(z,oP,'html',12,e,s,gg)
_(bO,oP)
_(eN,bO)
_(tM,eN)
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'] = [$gwx24_XC_2, './pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'];else __wxAppCode__['pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml'] = $gwx24_XC_2( './pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.wxml' );
	;__wxRoute = "pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.js";define("pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../../../../@babel/runtime/helpers/defineProperty"),o=require("../../../../../../constants/common/index.js"),n=(e=require("../../../../../../reducers/order-reducer/action-types.js"))&&e.__esModule?e:{default:e},i=require("../../../../../../business/common/contract.js");var s={slideToAgree:"请上滑看完本条款再同意",agreeToNext:"同意本条款，查看下一条款",agreeToClose:"同意本条款，下次不再提示"};Component({properties:{show:{type:Boolean,value:!1,observer:function(e){e&&this.initState()}},isInitState:{type:Boolean,value:!1}},data:{hasAgreedIndexArr:[],isConfirmDisable:!0,scrollToLeft:0,currentIndex:0,isHideTemplateTitle:!0,confirmBtnText:s.slideToAgree,electronicContract:{},type:o.CONTRACT_TYPE.SAME_CITY},observers:{type:function(e){this.onPropTypeChange(e)}},ready:function(){this.onPropTypeChange(this.data.type)},methods:{onPropTypeChange:function(e){var t=this,o=(0,i.getElectronicContractType)(e),s=function(o){var i=o.version,s=void 0===i?"":i,a=o.protocolVersion,c=void 0===a?"":a;t.setData({electronicContract:o}),getApp().store.dispatch({type:n.default.UPDATE_PROTOCOL_VERSION,payload:r({},e,{version:s,protocolVersion:c})})};(0,i.getElectronicContract)(o).then((function(e){s(e)})).catch((function(){s({title:"",content:"",version:"",protocolVersion:""})}))},initState:function(){this.setData({scrollToLeft:0,currentIndex:0,isConfirmDisable:!0,hasAgreedIndexArr:[],confirmBtnText:s.slideToAgree,type:o.CONTRACT_TYPE.SAME_CITY})},readServiceEnd:function(){this.data.currentIndex?this.setData({isConfirmDisable:!1,confirmBtnText:s.agreeToClosee,type:o.CONTRACT_TYPE.SAME_CITY_INSURANCE}):this.setData({isConfirmDisable:!1,confirmBtnText:s.agreeToNext,type:o.CONTRACT_TYPE.SAME_CITY})},citywideContractDialogClose:function(){this.setData({type:o.CONTRACT_TYPE.SAME_CITY}),this.triggerEvent("closeContract")},onContractConfirm:function(){var e=this.data,r=e.currentIndex,n=e.hasAgreedIndexArr,i=t(new Set([].concat(t(n),[r])));2===i.length?(this.triggerEvent("agreeContract"),this.setData({hasAgreedIndexArr:t(i)})):this.setData({isConfirmDisable:!0,currentIndex:0===r?1:0,scrollToLeft:0===r?550:0,hasAgreedIndexArr:t(i),confirmBtnText:s.slideToAgree,type:0===r?o.CONTRACT_TYPE.SAME_CITY_INSURANCE:o.CONTRACT_TYPE.SAME_CITY,scrollToTop:0})},noop:function(){}}});
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.js'});require("pages/order/sending/order-home/components/citywide-contract-dialog/citywide-contract-dialog.js");