$gwx81_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx81_XC_2 || [];
function gz$gwx81_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx81_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx81_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx81_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'nav-capsule'])
Z([a,[3,'height: '],[[7],[3,'navObj']],[3,'px;margin-top:'],[[7],[3,'navTop']],[3,'px;']])
Z([3,'goBack'])
Z([3,'nav-back-icon'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/scarlett/8a9cd3e1b3e2a5bd85c71a8d544fecdc539.png'])
Z([3,'nav-biz-icon'])
Z([3,'aspectFit'])
Z([[7],[3,'icon']])
Z([3,'goSearch'])
Z([3,'nav-search'])
Z([3,'nav-search-icon'])
Z(z[4])
Z([3,'https://p1.meituan.net/scarlett/35cf87ae0aba2f1e7325092eb03fea21517.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx81_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx81_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx81_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx81_XC_2=true;
var x=['./gc-business/header-components/header.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx81_XC_2_1()
var hU=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oV=_mz(z,'image',['bindtap',2,'class',1,'mode',2,'src',3],[],e,s,gg)
_(hU,oV)
var cW=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(hU,cW)
var oX=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var lY=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(oX,lY)
_(hU,oX)
_(r,hU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx81_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx81_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gc-business/header-components/header.wxml'] = [$gwx81_XC_2, './gc-business/header-components/header.wxml'];else __wxAppCode__['gc-business/header-components/header.wxml'] = $gwx81_XC_2( './gc-business/header-components/header.wxml' );
	;__wxRoute = "gc-business/header-components/header";__wxRouteBegin = true;__wxAppCurrentFile__="gc-business/header-components/header.js";define("gc-business/header-components/header.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),e="wx734c1ad7b3562129"==(null==t?void 0:t.getAccountInfoSync().miniProgram.appId)?"dp":"mt";Component({properties:{icon:String,text:String,templateKey:String},attached:function(){var a=this;"dp"===e&&this.dpRedirectFun(),t.getSystemInfo({success:function(e){var i=e.statusBarHeight,n=t.getMenuButtonBoundingClientRect(),r=n.top,o=e.windowWidth-n.right+n.width,s=i+n.height+2*(n.top-i);a.setData({height:e.statusBarHeight,navHeight:s,navTop:r,navObj:n.height,navObjWid:o,botomLHeight:e.screenHeight-e.safeArea.bottom})}})},data:{navHeight:0,navTop:0,navObj:0,navObjWid:0,botomLHeight:0},methods:{goBack:function(){t.switchTab({url:"dp"===e?"/pages/home/home":"/index/pages/mt/mt"})},goSearch:function(){t.navigateTo({url:"dp"===e?"/pages/websearch/websearch":"/search/pages/before-search/before-search"})},dpRedirectFun:function(){var e=this;t.request({url:"https://portal-portm.meituan.com/horn",data:{from:"dianpingWeappNavigation",os:"android",version:"v1"},success:function(a){a&&a.data&&a.data.customer&&a.data.customer[e.properties.templateKey].redirect&&t.redirectTo({url:a.data.customer[e.properties.templateKey].url})}})}}});
},{isPage:false,isComponent:true,currentFile:'gc-business/header-components/header.js'});require("gc-business/header-components/header.js");