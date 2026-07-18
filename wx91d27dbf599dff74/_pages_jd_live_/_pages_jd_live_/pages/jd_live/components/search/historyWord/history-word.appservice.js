$gwx83_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_35 || [];
function gz$gwx83_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'history']],[3,'length']])
Z([[7],[3,'history']])
Z([3,'*this'])
Z([3,'onTap'])
Z([a,[3,'history-word-item '],[[2,'?:'],[[7],[3,'canDelete']],[1,'word-label_action'],[1,'word-label']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[7],[3,'canDelete']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_35=true;
var x=['./pages/jd_live/components/search/historyWord/history-word.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_35_1()
var oBI=_v()
_(r,oBI)
if(_oz(z,0,e,s,gg)){oBI.wxVkey=1
var lCI=_v()
_(oBI,lCI)
var aDI=function(eFI,tEI,bGI,gg){
var xII=_mz(z,'view',['catch:tap',3,'class',1,'data-idx',2,'data-word',3],[],eFI,tEI,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,7,eFI,tEI,gg)){oJI.wxVkey=1
}
oJI.wxXCkey=1
_(bGI,xII)
return bGI
}
lCI.wxXCkey=2
_2z(z,1,aDI,e,s,gg,lCI,'item','index','*this')
}
oBI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxml'] = [$gwx83_XC_35, './pages/jd_live/components/search/historyWord/history-word.wxml'];else __wxAppCode__['pages/jd_live/components/search/historyWord/history-word.wxml'] = $gwx83_XC_35( './pages/jd_live/components/search/historyWord/history-word.wxml' );
	;__wxRoute = "pages/jd_live/components/search/historyWord/history-word";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/search/historyWord/history-word.js";define("pages/jd_live/components/search/historyWord/history-word.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),a=e(require("../../../emitter/index")),r=e(require("../../../utils/mping")),i=e(require("../historyCache")),o=require("../../../behaviors/exposureBP");new t.JDComponent({properties:{},behaviors:[(0,o.exposureBP)(".history-word-item","exposureHistory")],data:{history:[],canDelete:!1},lifetimes:{attached:function(){var e=this;this.onUpdate=function(){e.getCache()},a.default.on("history_cache_update",this.onUpdate),this.getCache()},detached:function(){a.default.off("history_cache_update",this.onUpdate)}},methods:{onTap:function(e){var t=this.data.canDelete,a=e.currentTarget.dataset,o=a.word,n=a.idx;t?(i.default.remove(n),this.getCache()):(this.triggerEvent("search",{word:o}),r.default.click({eventId:"WJDLive_Search_History",payload:{keyword:o,position:n},event:e}))},handleDelete:function(e){var t=e.currentTarget.dataset.flag;this.setData({canDelete:t})},onClear:function(){i.default.clear()},getCache:function(){var e=i.default.get();this.setData({history:e})},exposureHistory:function(e){var t=e.dataset,a=t.idx,i=t.word;r.default.exposure({eventId:"WJDLive_Search_History_Expo",payload:{text:i,position:a}})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/search/historyWord/history-word.js'});require("pages/jd_live/components/search/historyWord/history-word.js");