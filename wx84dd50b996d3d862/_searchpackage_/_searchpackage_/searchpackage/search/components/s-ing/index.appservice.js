$gwx4_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_11 || [];
function gz$gwx4_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'items']])
Z([3,'index'])
Z([3,'searchSearchKey'])
Z([3,'sugitem'])
Z([[7],[3,'item']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'wordtype']],[1,3]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'wordtype']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_11=true;
var x=['./searchpackage/search/components/s-ing/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_11_1()
var cMD=_v()
_(r,cMD)
var oND=function(aPD,lOD,tQD,gg){
var bSD=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],aPD,lOD,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,5,aPD,lOD,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(bSD,xUD)
if(_oz(z,6,aPD,lOD,gg)){xUD.wxVkey=1
}
oTD.wxXCkey=1
xUD.wxXCkey=1
_(tQD,bSD)
return tQD
}
cMD.wxXCkey=2
_2z(z,0,oND,e,s,gg,cMD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/s-ing/index.wxml'] = [$gwx4_XC_11, './searchpackage/search/components/s-ing/index.wxml'];else __wxAppCode__['searchpackage/search/components/s-ing/index.wxml'] = $gwx4_XC_11( './searchpackage/search/components/s-ing/index.wxml' );
	;__wxRoute = "searchpackage/search/components/s-ing/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/s-ing/index.js";define("searchpackage/search/components/s-ing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/objectSpread2"),i=(t=require("../../../../utils/debounce.js"))&&t.__esModule?t:{default:t};function s(t,e){var i=[],s=e.indexOf(t);return-1===s?(i.push({match:!1,word:e}),i):(i.push({match:!1,word:e.substring(0,s)}),i.push({match:!0,word:e.substring(s,s+t.length)}),i.push({match:!1,word:e.substring(s+t.length)}),i=i.filter((function(t){return!!t.word.length})))}Component({properties:{keyWord:{type:String,value:""},subList:{type:Array,value:[],observer:"changeList"}},data:{},lifetimes:{attached:function(){this.__sectionShow=!0;var t=getCurrentPages(),e=t[t.length-1];getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_suglist_pv",e.options),getApp().ah_stat().pvBegin("view/search/index/suglist")},detached:function(){this.__sectionShow=!1,getApp().ah_stat().pvEnd("view/search/index/suglist")}},pageLifetimes:{show:function(){if(this.__sectionShow){getApp().ah_stat().pvBegin("view/search/index/suglist");var t=getCurrentPages(),e=t[t.length-1];getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_suglist_pv",e.options)}},hide:function(){getApp().ah_stat().pvEnd("view/search/index/suglist")}},methods:{changeList:function(){var t=this.data,i=t.subList,a=t.keyWord,r=(i||[]).map((function(t){return e(e({},t),{},{q:a,matchWords:s(a,t.match_word)})}));this.setData({items:r})},searchSearchKey:(0,i.default)((function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("search",e.key),getApp().ah_stat().Event.stat("evt","click","auto_mini_search_middle_sug_series_click",{seriesid:e.wordid})}),300),jumptoNext:(0,i.default)((function(t){var e=t.currentTarget.dataset.item;3==e.wordtype&&(getApp().ah_stat().Event.stat("evt","click","auto_mini_search_middle_sug_series_go_click",{seriesid:e.wordid}),wx.navigateTo({url:e.jumpSmallurl})),5==e.wordtype&&(getApp().ah_stat().Event.stat("evt","click","search_sug_consult_click",{seriesid:e.wordid}),getApp().inquiry({seriesid:e.wordid}))}),300),updateSearchKey:(0,i.default)((function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("key",{event:"sug",value:e.key}),getApp().ah_stat().Event.stat("evt","click","auto_mini_search_middle_sug_series_list_click",{seriesid:e.wordid})}),300)}});
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/s-ing/index.js'});require("searchpackage/search/components/s-ing/index.js");