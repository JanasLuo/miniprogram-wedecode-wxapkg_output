$gwx6_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6_XC_57 || [];
function gz$gwx6_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'value-transition']],[1,'_div']],[1,'data-v-b5d64ab2']],[[7],[3,'color']]],[[4],[[5],[[5],[[2,'?:'],[[7],[3,'bgColorRise']],[1,'bg-color-rise'],[1,'']]],[[2,'?:'],[[7],[3,'bgColorDrop']],[1,'bg-color-drop'],[1,'']]]]]])
Z([[6],[[7],[3,'$slots']],[3,'default']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx6_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx6_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx6_XC_57=true;
var x=['./pages/quote/wzq-light-quotation/FlashPrice.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_XC_57_1()
var lQP=_n('view')
_rz(z,lQP,'class',0,e,s,gg)
var aRP=_v()
_(lQP,aRP)
if(_oz(z,1,e,s,gg)){aRP.wxVkey=1
var tSP=_n('slot')
_(aRP,tSP)
}
else{aRP.wxVkey=2
}
aRP.wxXCkey=1
_(r,lQP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx6_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/quote/wzq-light-quotation/FlashPrice.wxml'] = [$gwx6_XC_57, './pages/quote/wzq-light-quotation/FlashPrice.wxml'];else __wxAppCode__['pages/quote/wzq-light-quotation/FlashPrice.wxml'] = $gwx6_XC_57( './pages/quote/wzq-light-quotation/FlashPrice.wxml' );
	;__wxRoute = "pages/quote/wzq-light-quotation/FlashPrice";__wxRouteBegin = true;__wxAppCurrentFile__="pages/quote/wzq-light-quotation/FlashPrice.js";define("pages/quote/wzq-light-quotation/FlashPrice.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/quote/wzq-light-quotation/FlashPrice"],{"0b4d":function(o,t,e){var i=e("a3d7");e.n(i).a},"1a66":function(o,t,e){e.r(t);var i={props:["skin","price","zde"],data:function(){return{bgColorRise:!1,bgColorDrop:!1}},computed:{color:function(){return void 0!==this.zde?0==+this.zde?"color-equal":this.zde>0?"color-rise":"color-drop":""}},watch:{price:function(o,t){var e=this;this.bgColorRise=!1,this.bgColorDrop=!1,o>t?(this.bgColorRise=!0,setTimeout((function(){e.bgColorRise=!1}),300)):o<t&&(this.bgColorDrop=!0,setTimeout((function(){e.bgColorDrop=!1}),300))}}},n=(e("0b4d"),e("2877")),r=Object(n.a)(i,(function(){this.$createElement;this._self._c}),[],!1,null,"b5d64ab2",null);t.default=r.exports},a3d7:function(o,t,e){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/quote/wzq-light-quotation/FlashPrice-create-component",{"/pages/quote/wzq-light-quotation/FlashPrice-create-component":function(o,t,e){e("543d").createComponent(e("1a66"))}},[["/pages/quote/wzq-light-quotation/FlashPrice-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/quote/wzq-light-quotation/FlashPrice.js'});require("pages/quote/wzq-light-quotation/FlashPrice.js");