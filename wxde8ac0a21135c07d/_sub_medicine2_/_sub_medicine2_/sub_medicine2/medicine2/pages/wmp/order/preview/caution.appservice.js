$gwx64_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_15 || [];
function gz$gwx64_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_15=true;
var x=['./sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_15_1()
var c6Q=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
c6Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml'] = [$gwx64_XC_15, './sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml'];else __wxAppCode__['sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml'] = $gwx64_XC_15( './sub_medicine2/medicine2/pages/wmp/order/preview/caution.wxml' );
	;__wxRoute = "sub_medicine2/medicine2/pages/wmp/order/preview/caution";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine2/medicine2/pages/wmp/order/preview/caution.js";define("sub_medicine2/medicine2/pages/wmp/order/preview/caution.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../../../sub_medicine_pages/medicine/base/wmp/store/index.js")),a=e(require("../../../../../../sub_medicine_pages/medicine/base/wmp/init-page/index.js")),i=e(require("../../../../../../sub_medicine_pages/medicine/base/wmp/connect/index.js")),s=require("../../../../../../sub_medicine_pages/medicine/base/wmp/store/actions/purchase.js"),u=e(require("../../../../../../sub_medicine_pages/medicine/utils/mix.js")),n=e(require("../../../../../../sub_medicine_pages/medicine/base/wmp/base/index.js")),c=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,r={data:{selects:[],text:"",currentValue:"",focus:!1,placeholder:""},onInputCaution:function(e){var t=e.detail.value,a=this.data.currentValue;t.length>=50&&a.length>=50&&this.toast({message:"备注最多输入50字哦",className:"toast-caution"}),this.setData({currentValue:t})},onConfirmCaution:function(e){var a=e.detail.value,i=void 0===a?this.data.currentValue:a;i.replace(/\s+$/,"")!==t.default.getState().purchase.caution&&t.default.dispatch((0,s.setRecipient)({caution:i})),c.navigateBack()},onClickCautionSelect:function(e){var t=this,a=e.currentTarget.dataset.item,i=this.data.currentValue;i.length>=50&&this.toast({message:"备注最多输入50字哦",className:"toast-caution"});var s=i.replace(/\s+$/,""),u="".concat(s," ").concat(a," ").slice(0,50),n={focus:!0};i!==u&&Object.assign(n,{currentValue:u,text:u}),this.setData(n),this.clearTimeout(this.cautionFocusTo),this.cautionFocusTo=this._setTimeout((function(){t.setData({focus:!0})}),500)},onLoad:function(){var e=t.default.getState().purchase.caution,a=getApp(),i=a.remark_field;a.remark_field=null;var s={currentValue:e,text:e,focus:!0};if(i){var u=i.customer_values,n=i.default_values,c=i.hint,r=i.detail_hint;Object.assign(s,{placeholder:r,hint:c,selects:u.concat(n).slice(0,6)})}this.setData(s),this.loading(!1)}};(0,a.default)((0,u.default)(r,(0,i.default)(),n.default));
},{isPage:true,isComponent:true,currentFile:'sub_medicine2/medicine2/pages/wmp/order/preview/caution.js'});require("sub_medicine2/medicine2/pages/wmp/order/preview/caution.js");