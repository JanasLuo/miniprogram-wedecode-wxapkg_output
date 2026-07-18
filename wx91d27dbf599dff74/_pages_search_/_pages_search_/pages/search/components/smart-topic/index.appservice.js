$gwx29_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_20 || [];
function gz$gwx29_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_20=true;
var x=['./pages/search/components/smart-topic/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/smart-topic/index.wxml'] = [$gwx29_XC_20, './pages/search/components/smart-topic/index.wxml'];else __wxAppCode__['pages/search/components/smart-topic/index.wxml'] = $gwx29_XC_20( './pages/search/components/smart-topic/index.wxml' );
	;__wxRoute = "pages/search/components/smart-topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/smart-topic/index.js";define("pages/search/components/smart-topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),t=require("../../constants/sf.js"),a=require("../../list/managers/report.manager"),r={props:{keyword:{type:String,value:""},navHeight:{type:Number,value:0},smartTopicList:{type:Array,value:[]},topicCid3:{type:String,value:""}},data:{defaultIcon:"//img12.360buyimg.com/img/s34x34_jfs/t1/88186/29/34462/2867/63a94892F9950626c/e1993dc6686febc5.png",goodIcon:"//img12.360buyimg.com/img/s22x24_jfs/t1/66549/23/24772/1256/63a94892Edc104827/a6fdc445f18c0680.png"},computed:{},watch:{},methods:{onSmartTopic:function(e){var r=e.currentTarget.dataset,i=r.searchkey,c=r.index,o=r.tagid,s={page_type:"Smartbox",keyWord:r.tagtext,positionid:c+1};this.$emit("search",{key:i,as:0,sf:t.SF_SEARCH_TOPIC,ptag:"",topicCid3:this.topicCid3,topicTagId:o,entrance:"1101"}),(0,a.reportClick)("W_jdgwxcx_searchresult_Topic",{},{eparam:s,pageId:"W_jdgwxcx_searchresult"})}},created:function(){}};new e.WqComponent(r,"smart-topic");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/smart-topic/index.js'});require("pages/search/components/smart-topic/index.js");