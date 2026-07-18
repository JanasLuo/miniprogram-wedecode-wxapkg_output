$gwx1_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_6 || [];
function gz$gwx1_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'headerImgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_6=true;
var x=['./package/channel-search/components/page-header-style/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_6_1()
var lUE=_v()
_(r,lUE)
if(_oz(z,0,e,s,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/channel-search/components/page-header-style/index.wxml'] = [$gwx1_XC_6, './package/channel-search/components/page-header-style/index.wxml'];else __wxAppCode__['package/channel-search/components/page-header-style/index.wxml'] = $gwx1_XC_6( './package/channel-search/components/page-header-style/index.wxml' );
	;__wxRoute = "package/channel-search/components/page-header-style/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/channel-search/components/page-header-style/index.js";define("package/channel-search/components/page-header-style/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{styleData:{type:Object,value:{}},aladdinCardId:{type:String,value:""}},observers:{styleData:function(e){this.setData({headerStyle:this.getHeaderStyle(e)})}},data:{headerStyle:"",headerImgUrl:""},lifetimes:{attached:function(){this.init()}},methods:{init:function(){var e=this.getHeaderStyle(this.data.styleData);this.setData({headerImgUrl:this.data.styleData.background_image||"",headerStyle:e})},getHeaderStyle:function(e){var t="",a=e||{},r=a.bg_gradient_startcolor,n=a.bg_gradient_endcolor,i=a.pageHeaderHeight,o=a.scrollOffset,l=this.isColor(r),s=this.isColor(n);return l&&s&&(t+="background:linear-gradient(".concat(r,", ").concat(n,");")),i&&(t+="height: ".concat(i,"px;")),t+="top: ".concat(o||0,"px;")},handlePageScrolling:function(){},bindEvent:function(){var e=getCurrentPages(),t=e[e.length-1];t&&t.onPageScroll&&t.onPageScroll(this.handlePageScrolling.bind(this))},isColor:function(e){return/#?([0-9A-Za-z]{6}|[0-9A-Za-z]{8})/.test(e)}}});
},{isPage:false,isComponent:true,currentFile:'package/channel-search/components/page-header-style/index.js'});require("package/channel-search/components/page-header-style/index.js");