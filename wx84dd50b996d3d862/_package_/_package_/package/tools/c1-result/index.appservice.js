$gwx5_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_36 || [];
function gz$gwx5_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'recommandList']],[3,'length']])
Z([[7],[3,'recommandList']])
Z([3,'index'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_36=true;
var x=['./package/tools/c1-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_36_1()
var l5I=_v()
_(r,l5I)
if(_oz(z,0,e,s,gg)){l5I.wxVkey=1
}
var a6I=_v()
_(r,a6I)
var t7I=function(b9I,e8I,o0I,gg){
var oBJ=_n('recommend-item')
_rz(z,oBJ,'item',3,b9I,e8I,gg)
_(o0I,oBJ)
return o0I
}
a6I.wxXCkey=4
_2z(z,1,t7I,e,s,gg,a6I,'item','index','index')
l5I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/tools/c1-result/index.wxml'] = [$gwx5_XC_36, './package/tools/c1-result/index.wxml'];else __wxAppCode__['package/tools/c1-result/index.wxml'] = $gwx5_XC_36( './package/tools/c1-result/index.wxml' );
	;__wxRoute = "package/tools/c1-result/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/tools/c1-result/index.js";define("package/tools/c1-result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),t=(a(require("../../../utils/cache/cacheutil.js")),a(require("../../../service/location.js"))),c=a(require("../../../requests/request.js"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{recommandList:[]},onLoad:function(e){var r=this;t.default.getArea().then((function(t){r.getPublicOrderSuccRecommand(t.cityid,e.specid,e.phone)}))},getPublicOrderSuccRecommand:function(t,a,n){var i=this;return r(e().mark((function r(){var s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,c.default.getPublicOrderSuccRecommand({data:{cityid:t,specid:a,phone:n}});case 3:if(0!==(s=e.sent).returncode){e.next=10;break}console.log("res.result.list",s.result.list),u=(s.result.list||[]).map((function(e){var r="".concat((e.MinPrice/1e4).toFixed(2)),t="".concat((e.MaxPrice/1e4).toFixed(2));return{price:e.MinPrice===e.MaxPrice?"".concat(r,"万"):"".concat(r,"-").concat(t,"万"),name:e.SeriesName,img:e.SpecImage,id:e.SeriesId}})),i.setData({recommandList:u}),e.next=11;break;case 10:throw s;case 11:e.next=15;break;case 13:e.prev=13,e.t0=e.catch(0);case 15:case"end":return e.stop()}}),r,null,[[0,13]])})))()}});
},{isPage:true,isComponent:true,currentFile:'package/tools/c1-result/index.js'});require("package/tools/c1-result/index.js");