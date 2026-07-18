$gwx11_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_45 || [];
function gz$gwx11_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'list']],[3,'length']])
Z([[7],[3,'animation']])
Z([3,'transitionEnd'])
Z([3,'w-100'])
Z([3,'w-100 '])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_45=true;
var x=['./gnc/pages/tigermachine/tiger-scroll/tiger-scroll.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_45_1()
var oZN=_v()
_(r,oZN)
if(_oz(z,0,e,s,gg)){oZN.wxVkey=1
var f1N=_mz(z,'view',['animation',1,'bindtransitionend',1,'class',2],[],e,s,gg)
var c2N=_n('scroll-view')
_rz(z,c2N,'class',4,e,s,gg)
_(f1N,c2N)
_(oZN,f1N)
}
oZN.wxXCkey=1
oZN.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/pages/tigermachine/tiger-scroll/tiger-scroll.wxml'] = [$gwx11_XC_45, './gnc/pages/tigermachine/tiger-scroll/tiger-scroll.wxml'];else __wxAppCode__['gnc/pages/tigermachine/tiger-scroll/tiger-scroll.wxml'] = $gwx11_XC_45( './gnc/pages/tigermachine/tiger-scroll/tiger-scroll.wxml' );
	;__wxRoute = "gnc/pages/tigermachine/tiger-scroll/tiger-scroll";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/pages/tigermachine/tiger-scroll/tiger-scroll.js";define("gnc/pages/tigermachine/tiger-scroll/tiger-scroll.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0});Component({lifetimes:{created:function(){},attached:function(){var a=t.createAnimation({duration:0,delay:0});this.animation=a;var i=this.data.list.length;a.translateY("-".concat(100-100/i,"%")).step(),this.setData({animation:a.export()})}},properties:{list:{type:Array,default:[]},index:{type:Number,default:0},scroll:{type:Boolean,default:!1}},data:{style:"",top0:!1,animation:{}},observers:{scroll:function(t){t&&this.start()}},methods:{start:function(){this.animation=t.createAnimation({duration:3e3,delay:300*this.data.index,timingFunction:"ease-out"}),this.animation.translateY(0).step(),this.setData({animation:this.animation.export()})},transitionEnd:function(){this.triggerEvent("complete")}}});
},{isPage:false,isComponent:true,currentFile:'gnc/pages/tigermachine/tiger-scroll/tiger-scroll.js'});require("gnc/pages/tigermachine/tiger-scroll/tiger-scroll.js");