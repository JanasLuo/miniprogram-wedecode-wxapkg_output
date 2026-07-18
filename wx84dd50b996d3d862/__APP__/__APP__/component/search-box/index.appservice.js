$gwx_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_74 || [];
function gz$gwx_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search'])
Z([[7],[3,'city']])
Z(z[0])
Z([3,'search__right'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'newCarShadingWord']],[[2,'!='],[[7],[3,'current']],[1,'2']]],[[2,'!='],[[7],[3,'used']],[1,'used']]])
Z([[2,'&&'],[[7],[3,'UsedCarShadingWord']],[[2,'=='],[[7],[3,'current']],[1,'2']]])
Z([[2,'&&'],[[7],[3,'UsedCarShadingWordIndex']],[[2,'=='],[[7],[3,'used']],[1,'used']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_74=true;
var x=['./component/search-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_74_1()
var eDR=_n('view')
_rz(z,eDR,'class',0,e,s,gg)
var bER=_v()
_(eDR,bER)
if(_oz(z,1,e,s,gg)){bER.wxVkey=1
}
var oFR=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var xGR=_v()
_(oFR,xGR)
if(_oz(z,4,e,s,gg)){xGR.wxVkey=1
}
var oHR=_v()
_(oFR,oHR)
if(_oz(z,5,e,s,gg)){oHR.wxVkey=1
}
var fIR=_v()
_(oFR,fIR)
if(_oz(z,6,e,s,gg)){fIR.wxVkey=1
}
xGR.wxXCkey=1
oHR.wxXCkey=1
fIR.wxXCkey=1
_(eDR,oFR)
bER.wxXCkey=1
_(r,eDR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/search-box/index.wxml'] = [$gwx_XC_74, './component/search-box/index.wxml'];else __wxAppCode__['component/search-box/index.wxml'] = $gwx_XC_74( './component/search-box/index.wxml' );
	;__wxRoute = "component/search-box/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/search-box/index.js";define("component/search-box/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{cityName:{type:String,value:"北京"},city:{type:Boolean,value:!1},sourceid:Number,searchType:{type:String,value:"car"},newCarShadingWord:{type:Array},UsedCarShadingWord:{type:Array},current:String,UsedCarShadingWordIndex:{type:Array},used:String},data:{},methods:{search:function(e){var r=this.data,t=r.sourceid,a=r.searchType,c=r.searchword;wx.navigateTo({url:"/searchpackage/search/index?searchType=".concat(a,"&sourceid=").concat(t,"&searchword=").concat(c)}),getApp().AH_STAT.Event.stat("evt","click","article_search_click",{sourceid:t}),this.triggerEvent("search",e)},transmitShadedWord:function(e){var r=e.currentTarget.dataset.searchword;this.setData({searchword:r})},catchTouchMove:function(){return!1},selectCity:function(e){this.triggerEvent("selectCity",e)}}});
},{isPage:false,isComponent:true,currentFile:'component/search-box/index.js'});require("component/search-box/index.js");