$gwx79_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_18 || [];
function gz$gwx79_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'book-notes-container'])
Z([3,'bookNoteItem'])
Z([[7],[3,'innerBookNotes']])
Z([3,'title'])
Z([[7],[3,'bookNoteItem']])
Z([3,'book-note-item'])
Z([[7],[3,'dealInfo']])
Z([[7],[3,'isCareFont']])
Z([[7],[3,'reserveFoldStatus']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_18=true;
var x=['./ticketOrderDetail/components/native-com/book-notes/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_18_1()
var cCG=_mz(z,'scroll-view',['scrollY',-1,'class',0],[],e,s,gg)
var oDG=_v()
_(cCG,oDG)
var lEG=function(tGG,aFG,eHG,gg){
var oJG=_mz(z,'book-note-item',['bookNoteItem',4,'class',1,'dealInfo',2,'isCareFont',3,'reserveFoldStatus',4],[],tGG,aFG,gg)
_(eHG,oJG)
return eHG
}
oDG.wxXCkey=4
_2z(z,2,lEG,e,s,gg,oDG,'bookNoteItem','index','title')
_(r,cCG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/components/native-com/book-notes/index.wxml'] = [$gwx79_XC_18, './ticketOrderDetail/components/native-com/book-notes/index.wxml'];else __wxAppCode__['ticketOrderDetail/components/native-com/book-notes/index.wxml'] = $gwx79_XC_18( './ticketOrderDetail/components/native-com/book-notes/index.wxml' );
	;__wxRoute = "ticketOrderDetail/components/native-com/book-notes/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/components/native-com/book-notes/index.js";define("ticketOrderDetail/components/native-com/book-notes/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./api");Component({properties:{isCareFont:{type:Boolean,value:!1},dealInfo:{type:Object,value:null},reserveFoldStatus:{type:Boolean,value:!1}},data:{innerBookNotes:[]},observers:{dealInfo:function(e){e&&this.init(e)}},methods:{init:function(e){var o=this,t=e.dealId,i=void 0===t?"":t,n=e.poiId,s=void 0===n?"":n,a=e.stid,l=void 0===a?"":a,h=e.highlightRuleKeys,r=void 0===h?"":h,d=e.bookNotes,u=void 0===d?[]:d;u&&u.length?this.setData({innerBookNotes:u}):i&&s&&this.fetchBookNotes({dealId:i,poiId:s,stid:l,highlightRuleKeys:r,showImageDesc:1}).then((function(e){o.setData({innerBookNotes:e})}))},fetchBookNotes:function(o){return(0,e.fetchWeakDealInfo)(o).then((function(e){return e&&e.bookNotes?e.bookNotes:[]})).catch((function(e){console.log("--- 接口异常 ---",e)}))}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/components/native-com/book-notes/index.js'});require("ticketOrderDetail/components/native-com/book-notes/index.js");