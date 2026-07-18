$gwx79_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_0 || [];
function gz$gwx79_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'taskId']],[[7],[3,'source']]],[[7],[3,'migrateInfo']]])
Z([3,'migratePopupClose'])
Z([[7],[3,'migrateInfo']])
Z([[7],[3,'source']])
Z([[7],[3,'taskId']])
Z([3,'page'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_0=true;
var x=['./pages/migrate/index.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_0_1()
var oB=e_[x[0]].i
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'migrate-popup',['bind:migratePopupClose',1,'migrateInfo',1,'source',2,'taskId',3,'type',4],[],e,s,gg)
_(xC,oD)
}
_ai(oB,x[1],e_,x[0],4,2)
var fE=_v()
_(r,fE)
var cF=_oz(z,7,e,s,gg)
var hG=_gd(x[0],cF,e_,d_)
if(hG){
var oH=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[0],5,14)
xC.wxXCkey=1
xC.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/migrate/index.wxml'] = [$gwx79_XC_0, './pages/migrate/index.wxml'];else __wxAppCode__['pages/migrate/index.wxml'] = $gwx79_XC_0( './pages/migrate/index.wxml' );
	;__wxRoute = "pages/migrate/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/migrate/index.js";define("pages/migrate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../bases/page.js"),e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a]);return e.default=t,e}(require("../../common/toast/toast"));new t.JDPage({data:{source:null,migrateInfo:null,taskId:null,hasDraw:null},onLoad:function(t){t.hasDraw||e.show({icon:e.ICON.INFO,duration:2e3,content:0==t.migrateInfo.drawStatus?"领取成功":"部分券领取成功，其他请稍后再试",contentStyle:"color: #FFFFFF;font-size: 28rpx;font-weight: 500;text-align: center;"}),this.setData({source:t.source,migrateInfo:t.migrateInfo,taskId:t.taskId})},migratePopupClose:function(){wx.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/migrate/index.js'});require("pages/migrate/index.js");