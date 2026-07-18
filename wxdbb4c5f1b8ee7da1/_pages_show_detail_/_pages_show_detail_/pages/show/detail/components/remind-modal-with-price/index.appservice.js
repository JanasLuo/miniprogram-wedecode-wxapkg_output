$gwx16_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_53 || [];
function gz$gwx16_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'onSubmit'])
Z([1,true])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'phoneNumber']],[3,'length']],[1,11]],[[2,'!'],[[2,'!'],[[7],[3,'focus']]]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_53=true;
var x=['./pages/show/detail/components/remind-modal-with-price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_53_1()
var bYL=_v()
_(r,bYL)
if(_oz(z,0,e,s,gg)){bYL.wxVkey=1
var x1L=_mz(z,'form',['bindsubmit',1,'reportSubmit',1],[],e,s,gg)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,3,e,s,gg)){o2L.wxVkey=1
}
o2L.wxXCkey=1
_(bYL,x1L)
}
var oZL=_v()
_(r,oZL)
if(_oz(z,4,e,s,gg)){oZL.wxVkey=1
}
bYL.wxXCkey=1
oZL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxml'] = [$gwx16_XC_53, './pages/show/detail/components/remind-modal-with-price/index.wxml'];else __wxAppCode__['pages/show/detail/components/remind-modal-with-price/index.wxml'] = $gwx16_XC_53( './pages/show/detail/components/remind-modal-with-price/index.wxml' );
	;__wxRoute = "pages/show/detail/components/remind-modal-with-price/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/remind-modal-with-price/index.js";define("pages/show/detail/components/remind-modal-with-price/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{show:{type:Boolean,value:!1},tags:{type:Array,value:[],observer:function(t){var e=this.data.phoneNumber,i=this.judgeDisable(t,e);this.setData({disable:i})}},phoneNumber:{type:String,value:"",observer:function(t){var e=this.data.tags,i=this.judgeDisable(e,t);this.setData({disable:i})}},isIphoneX:{type:Boolean,value:!1},isIphone:{type:Boolean,value:!1}},data:{disable:!1,focus:!1},methods:{noop:function(){},onSubmit:function(t){var e=t.detail.formId;this.triggerEvent("submit",{formId:e})},closeModal:function(){this.triggerEvent("close")},oninputChange:function(t){var e=t.detail.value;this.triggerEvent("inputchange",e)},onselect:function(t){var e=t.currentTarget.dataset,i={ticketPriceId:e.tid,ticketPriceValue:e.price};this.triggerEvent("priceselect",i)},judgeDisable:function(t,e){var i=t.filter((function(t){return!!t.selected})).length,n=e.length;return!(i>0&&11===n)},setFocus:function(){this.setData({focus:!0})},unSetFocus:function(){this.setData({focus:!1})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/remind-modal-with-price/index.js'});require("pages/show/detail/components/remind-modal-with-price/index.js");