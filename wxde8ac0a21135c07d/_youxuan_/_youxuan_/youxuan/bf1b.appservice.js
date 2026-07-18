$gwx38_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx38_XC_58 || [];
function gz$gwx38_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx38_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx38_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx38_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([1,false])
Z([[6],[[7],[3,'searchWordsDTO']],[3,'bottomWords']])
Z([3,'index'])
Z([3,'tapTag'])
Z([3,'tag-item'])
Z([[7],[3,'index']])
Z([a,[3,'background-color : '],[[2,'||'],[[6],[[7],[3,'skinVO']],[3,'bottomWordButtonColor']],[1,'#0000000A']],[3,';color: '],[[2,'||'],[[6],[[7],[3,'skinVO']],[3,'bottomWordButtonFontColor']],[1,'#000000CC']],[3,';']])
Z([[7],[3,'wordBid']])
Z([3,'onMvReport'])
})(__WXML_GLOBAL__.ops_cached.$gwx38_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx38_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx38_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx38_XC_58=true;
var x=['./youxuan/bf1b.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx38_XC_58_1()
var c83=_mz(z,'scroll-view',['enhanced',-1,'scrollX',0,'showScrollbar',1],[],e,s,gg)
var h93=_v()
_(c83,h93)
var o03=function(oB4,cA4,lC4,gg){
var tE4=_mz(z,'view',['bindtap',4,'class',1,'mark:index',2,'style',3],[],oB4,cA4,gg)
var eF4=_mz(z,'gfdd',['noData',-1,'bid',8,'bindmvReport',1],[],oB4,cA4,gg)
_(tE4,eF4)
_(lC4,tE4)
return lC4
}
h93.wxXCkey=4
_2z(z,2,o03,e,s,gg,h93,'item','index','index')
_(r,c83)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx38_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx38_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan/bf1b.wxml'] = [$gwx38_XC_58, './youxuan/bf1b.wxml'];else __wxAppCode__['youxuan/bf1b.wxml'] = $gwx38_XC_58( './youxuan/bf1b.wxml' );
	;__wxRoute = "youxuan/bf1b";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan/bf1b.js";define("youxuan/bf1b.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../@babel/runtime/helpers/Arrayincludes");var e=require("./7ef8.js").getApp,t=require("./7ef8.js").Component,o=require("./1838.js")(require("./8e21.js")),r=require("./24f9.js"),i=require("./f77d.js"),a=(require("./b8a1.js")(t),e()),s={cid:"c_youxuan_shouye"};(0,r.defineComponent)({properties:{searchWordsDTO:{type:Object,value:{},observer:function(e,t){t.requestid&&e.requestid!==t.requestid&&this.fetchMvReport()}},skinVO:{type:Object,value:{bottomWordButtonColor:"#0000000A",bottomWordButtonFontColor:"#000000CC"}},isVillage:{type:Boolean,value:!1}},data:{wordBid:"b_youxuan_shbpg9pv_mv"},attached:function(){},methods:{onMvReport:function(t){try{var r,i,a=null==(r=e().page())||null==(i=r.data)?void 0:i.__mvHandler;if("function"==typeof a){var s=t.detail.bid,d=t.mark.index,u=void 0===d?0:d;a({detail:{bid:s,lxParams:(0,o.default)({specifyCid:"c_youxuan_shouye"},this.buildLxParams(u))}})}}catch(e){}},fetchMvReport:function(){var e=this,t=this.data.searchWordsDTO.bottomWords,o=void 0===t?[]:t;o.length&&o.forEach((function(t,o){e.onMvReport({detail:{bid:e.data.wordBid},mark:{index:o}})}))},tapTag:function(e){var t=e.mark.index,o=void 0===t?0:t;a.$lxLog.mc("b_youxuan_shbpg9pv_mc",this.buildLxParams(o),s),this.gotoSearch(o)},gotoSearch:function(e){void 0===e&&(e=0);var t=this.data.searchWordsDTO,o=t.bottomWords,r=void 0===o?[]:o,s=t.requestid,d=t.abStrategyMap,u="/pages/searchResult/index",n=r[e],c=n.showText||"",h=n.searchText||"",l=(d||{}).searchRevisionAB,v=void 0===l?"c":l,b={showText:c,searchText:h,requestid:s,searchRevisionAB:"c"===v||"d"===v,moduleName:"yxshouyeSearchBox"},m=(0,i.qsStringify)(b),p=u.includes("?")?"&":"?",x=u+p+m+"&source=underboxRec&searchFrom=underboxRec";a.$router.goto(x,{label_name:(null==n?void 0:n.buyTimesMetric)||"-999"})},buildLxParams:function(e){var t=this.data.searchWordsDTO,r=t.bottomWords,i=void 0===r?[]:r,a=t.requestid,s=void 0===a?"":a,d=i[e];return(0,o.default)({index_id:e,button_name:d.showText,requestid:s},d.extMap||{})}}});
},{isPage:false,isComponent:true,currentFile:'youxuan/bf1b.js'});require("youxuan/bf1b.js");