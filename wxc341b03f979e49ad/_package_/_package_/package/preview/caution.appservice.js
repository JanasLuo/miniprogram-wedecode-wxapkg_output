$gwx1_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_31 || [];
function gz$gwx1_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_31=true;
var x=['./package/preview/caution.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_31_1()
var oTS=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oTS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/preview/caution.wxml'] = [$gwx1_XC_31, './package/preview/caution.wxml'];else __wxAppCode__['package/preview/caution.wxml'] = $gwx1_XC_31( './package/preview/caution.wxml' );
	;__wxRoute = "package/preview/caution";__wxRouteBegin = true;__wxAppCurrentFile__="package/preview/caution.js";define("package/preview/caution.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../adapter/index.js"),e=require("../../utils/object-assign.js"),a=require("../../actions/purchase.js").setRecipient,s=require("../../weapp-redux/index.js").connect,i=require("../../utils/mix.js"),u=require("../../pages/base.js"),c={data:{selects:[],text:"",currentValue:"",focus:!1,placeholder:""},onInputCaution:function(t){var e=t.detail.value,a=this.data.currentValue;e.length>=50&&a.length>=50&&this.toast({message:"备注最多输入50字哦",className:"toast-caution"}),this.setData({currentValue:e})},onConfirmCaution:function(e){var s=e.detail.value,i=void 0===s?this.data.currentValue:s,u=i.replace(/\s+$/,""),c=(0,t.getStore)();u!==c.getState().purchase.caution&&c.dispatch(a({caution:i})),wx.navigateBack()},onClickCautionSelect:function(t){var a=this,s=t.currentTarget.dataset.item,i=this.data.currentValue;i.length>=50&&this.toast({message:"备注最多输入50字哦",className:"toast-caution"});var u=i.replace(/\s+$/,""),c="".concat(u," ").concat(s," ").slice(0,50),r={focus:!0};i!==c&&e(r,{currentValue:c,text:c}),this.setData(r),this.clearTimeout(this.cautionFocusTo),this.cautionFocusTo=this._setTimeout((function(){a.setData({focus:!0})}),500)},onLoad:function(){var a=(0,t.getStore)().getState().purchase.caution,s=getApp(),i=s.remark_field;s.remark_field=null;var u={currentValue:a,text:a,focus:!0};if(i){var c=i.customer_values,r=i.default_values,n=i.hint,o=i.detail_hint;e(u,{placeholder:o,hint:n,selects:c.concat(r).slice(0,6)})}this.setData(u),this.loading(!1)}};(0,t.InitPage)(i(c,s(),u));
},{isPage:true,isComponent:true,currentFile:'package/preview/caution.js'});require("package/preview/caution.js");