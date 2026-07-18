$gwx62_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_34 || [];
function gz$gwx62_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'captcha-bottom'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'#155bd4'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([3,'16px'])
Z([[7],[3,'checked']])
Z(z[1])
Z(z[2])
Z([1,true])
Z([[7],[3,'theme']])
Z([3,'btns-btn'])
Z([[8],'tap',[[8],'en',[1,'handleSubmit']]])
Z([[7],[3,'disabled']])
Z([[7],[3,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_34=true;
var x=['./packages/async-tee/@y/pptc/lib/components/captcha/bottom.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_34_1()
var oRH=_n('view')
_rz(z,oRH,'class',0,e,s,gg)
var fSH=_mz(z,'b',['bind:_init',1,'bind:change',1,'checkedColor',2,'data-t',3,'iconSize',4,'value',5],[],e,s,gg)
_(oRH,fSH)
var cTH=_mz(z,'a',['bind:_init',7,'bind:tap',1,'block',2,'color',3,'customClass',4,'data-t',5,'disabled',6,'loading',7],[],e,s,gg)
_(oRH,cTH)
_(r,oRH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-tee/@y/pptc/lib/components/captcha/bottom.wxml'] = [$gwx62_XC_34, './packages/async-tee/@y/pptc/lib/components/captcha/bottom.wxml'];else __wxAppCode__['packages/async-tee/@y/pptc/lib/components/captcha/bottom.wxml'] = $gwx62_XC_34( './packages/async-tee/@y/pptc/lib/components/captcha/bottom.wxml' );
	;__wxRoute = "packages/async-tee/@y/pptc/lib/components/captcha/bottom";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-tee/@y/pptc/lib/components/captcha/bottom.js";define("packages/async-tee/@y/pptc/lib/components/captcha/bottom.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1SFz",Object.assign({},require("~/v.js").modules,{"1SFz":function(e,t,i){i.r(t);var n={name:"LoginBottom",props:{modeChangeText:String,disabled:Boolean,theme:String,loading:Boolean},data:()=>({checked:!1}),methods:{onChange(){this.checked=!this.checked,this.$emit("on-change",{checked:this.checked})},handleChangeMode(){this.$emit("on-mode-change")},handleViewAgreement(){this.$emit("on-view-agreement")},handleSubmit(){this.checked?this.$emit("on-submit"):this.$emit("on-toast",{message:"请阅读并勾选协议"})}},ud:!0},h=i("9ZMt");t.default=h.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-tee/@y/pptc/lib/components/captcha/bottom.js'});require("packages/async-tee/@y/pptc/lib/components/captcha/bottom.js");