$gwx10_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_60 || [];
function gz$gwx10_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'live__interaction__join'])
Z([[2,'&&'],[[7],[3,'joinMessage']],[[7],[3,'isFollow']]])
Z([[2,'&&'],[[7],[3,'joinMessage']],[[7],[3,'isAnchor']]])
Z([[7],[3,'isAnchor']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_60=true;
var x=['./tool-package/pages/live-room/components/animation-join/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_60_1()
var bER=_n('view')
_rz(z,bER,'class',0,e,s,gg)
var oFR=_v()
_(bER,oFR)
if(_oz(z,1,e,s,gg)){oFR.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){oFR.wxVkey=2
var xGR=_v()
_(oFR,xGR)
if(_oz(z,3,e,s,gg)){xGR.wxVkey=1
}
xGR.wxXCkey=1
}
oFR.wxXCkey=1
_(r,bER)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/animation-join/index.wxml'] = [$gwx10_XC_60, './tool-package/pages/live-room/components/animation-join/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/animation-join/index.wxml'] = $gwx10_XC_60( './tool-package/pages/live-room/components/animation-join/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/animation-join/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/animation-join/index.js";define("tool-package/pages/live-room/components/animation-join/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../@babel/runtime/helpers/toConsumableArray");function a(){return s.apply(this,arguments)}function s(){return(s=n(t().mark((function e(){var n,r,a,s,i,o,c,u,l,h,p=arguments;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=p.length>0&&void 0!==p[0]?p[0]:[],!(r=n.length)){e.next=11;break}return a=n[0].contentInfo,s=a.extra,i=a.type,o=a.user,c=o.name,u="".concat(c," 加入直播间"),l=s.isAnchor,s.interactionInfo,h=56===parseInt(i),r>1&&(u="".concat(c,"等").concat(r,"人加入直播间")),h&&(c.length>5&&(c="".concat(c.substring(0,4),"...")),u="".concat(c,"闪亮登场")),e.abrupt("return",{message:u,isAnchor:parseInt(l),isFollow:h});case 11:return e.abrupt("return",{});case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}Component({options:{pureDataPattern:/^_/},properties:{text:{type:String,value:""},items:{type:Array,value:[],observer:function(e){if(e.length>0&&(e=e.filter((function(e){if(56===parseInt(e.contentInfo.type))return e}))),!(e.length<=0)){var t=this.data._joinItems;this.data._joinItems=[].concat(r(t),r(e)),this.renderBlock()}}}},data:{_joinItems:[],_renderItems:[],joinMessage:"",isAnchor:!1,isFollow:!1},methods:{renderBlock:(e=n(t().mark((function e(){var n,r,s,i,o,c,u,l=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data,r=n.joinMessage,s=n._joinItems){e.next=3;break}return e.abrupt("return");case 3:if(!r){e.next=5;break}return e.abrupt("return");case 5:return e.next=7,a(s);case 7:i=e.sent,o=i.message,c=i.isAnchor,u=i.isFollow,this.data._joinItems=[],this.setData({joinMessage:o,isAnchor:c,isFollow:u},(function(){l.countDownClear()}));case 13:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)}),countDownClear:function(){var e=this;this.__countTimer&&clearTimeout(this.__countTimer),this.__countTimer=setTimeout((function(){e.setData({joinMessage:""},(function(){clearTimeout(e.__countTimer)}))}),2100)}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/animation-join/index.js'});require("tool-package/pages/live-room/components/animation-join/index.js");