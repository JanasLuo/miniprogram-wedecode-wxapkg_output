$gwx_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_43 || [];
function gz$gwx_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'opt']])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'btnClick',[[8],'en',[1,'handleClick']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_43=true;
var x=['./@y/dt/src/dc/title-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_43_1()
var c5N=_mz(z,'a',['_opt',0,'bind:_init',1,'bind:btn-click',1,'data-t',2],[],e,s,gg)
_(r,c5N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['@y/dt/src/dc/title-text/index.wxml'] = [$gwx_XC_43, './@y/dt/src/dc/title-text/index.wxml'];else __wxAppCode__['@y/dt/src/dc/title-text/index.wxml'] = $gwx_XC_43( './@y/dt/src/dc/title-text/index.wxml' );
	;__wxRoute = "@y/dt/src/dc/title-text/index";__wxRouteBegin = true;__wxAppCurrentFile__="@y/dt/src/dc/title-text/index.js";define("@y/dt/src/dc/title-text/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("oDak",Object.assign({},require("~/v.js").modules,{oDak:function(e,t,i){i.r(t);var l=i("9ZMt"),a=i("R7Zb"),n=i("/XVY"),o=Object(n.a)({template:{default:"normal"},title:{default:""},titleFontSize:{default:16},titleFontWeight:{default:500},titleColor:{default:"#323233"},desc:{type:[String,Object],default:""},descFontSize:{default:12},descFontWeight:{default:400},descColor:{default:"#969799"},bgColor:{default:"#fff"},textAlign:{default:"left"},showDivider:{default:!1},showLink:{default:!1},link:{default:()=>({})},linkType:{default:1},linkText:{default:"查看更多"},linkVerticalAlign:{default:"top"},wxLinkType:{default:"follow"},pageMargin:{default:0},linkColor:{},linkExtraStyle:{},linkFontSize:{},titleLines:{},descLines:{},descLineHeight:{}}),{useTpx:u}=l.default.style,d={mixins:[Object(a.a)({optDesc:o})],props:{needSubscribeMessage:{type:Boolean,default:!1}},computed:{wrapStyle(){if(this.opt.pageMargin)return{margin:"0 "+u(this.pageMargin)}}},methods:{handleClick(){var{link:e,template:t,wxLinkType:i}=this.opt,{linkType:l}=e||{};if(e&&("wx"!==t||"follow"!==i))return!this.needSubscribeMessage||"platform_coupon"!==l&&"coupon"!==l?void this.$emit("jumpToLink",e):this.$emit("handleCouponClick",{windowType:"micro_dc_link_coupon",subscribeType:"优惠券跳链",next:()=>{this.$emit("jumpToLink",e)}})}},ud:!0};t.default=l.default.component(d)}}));
},{isPage:false,isComponent:true,currentFile:'@y/dt/src/dc/title-text/index.js'});require("@y/dt/src/dc/title-text/index.js");