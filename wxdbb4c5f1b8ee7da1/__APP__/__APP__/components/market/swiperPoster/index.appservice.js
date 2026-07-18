$gwx_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_14 || [];
function gz$gwx_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'posterData']],[[6],[[7],[3,'posterData']],[3,'swiperList']]],[[6],[[6],[[7],[3,'posterData']],[3,'swiperList']],[3,'length']]])
Z([[9],[[9],[[8],'titleImage',[[6],[[7],[3,'posterData']],[3,'swiperTitleImage']]],[[8],'title',[[6],[[7],[3,'posterData']],[3,'swiperTitle']]]],[[8],'titleIcon',[[6],[[7],[3,'posterData']],[3,'swiperTitleIcon']]]])
Z([3,'module-title'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_14=true;
var x=['./components/market/swiperPoster/index.wxml','../_module-title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_14_1()
var oFK=e_[x[0]].i
_ai(oFK,x[1],e_,x[0],1,1)
var xGK=_v()
_(r,xGK)
if(_oz(z,0,e,s,gg)){xGK.wxVkey=1
var oHK=_v()
_(xGK,oHK)
var fIK=_oz(z,2,e,s,gg)
var cJK=_gd(x[0],fIK,e_,d_)
if(cJK){
var hKK=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oHK.wxXCkey=3
cJK(hKK,hKK,oHK,gg)
gg.f=cur_globalf
}
else _w(fIK,x[0],1,165)
}
xGK.wxXCkey=1
oFK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/market/swiperPoster/index.wxml'] = [$gwx_XC_14, './components/market/swiperPoster/index.wxml'];else __wxAppCode__['components/market/swiperPoster/index.wxml'] = $gwx_XC_14( './components/market/swiperPoster/index.wxml' );
	;__wxRoute = "components/market/swiperPoster/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/market/swiperPoster/index.js";define("components/market/swiperPoster/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MovieComponent({properties:{posterData:{type:Object,value:null}},methods:{toPosterUrl:function(e){var i=e.currentTarget.dataset.poster.swiperJumpUrl;i&&t.goto(i)},getImageHeight:function(e){var i=this.data.swiperHeight,o=void 0===i?0:i,r=t.$systemInfo.windowWidth,s=void 0===r?0:r,a=e.detail,n=a.width,p=s*a.height/n;this.setData({swiperHeight:o>=p?o:p})}}})}();
},{isPage:false,isComponent:true,currentFile:'components/market/swiperPoster/index.js'});require("components/market/swiperPoster/index.js");