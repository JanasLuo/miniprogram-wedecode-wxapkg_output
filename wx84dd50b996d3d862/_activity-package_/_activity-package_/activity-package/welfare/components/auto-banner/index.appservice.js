$gwx2_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_54 || [];
function gz$gwx2_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_54=true;
var x=['./activity-package/welfare/components/auto-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_54_1()
var o4J=_v()
_(r,o4J)
if(_oz(z,0,e,s,gg)){o4J.wxVkey=1
var f5J=_v()
_(o4J,f5J)
if(_oz(z,1,e,s,gg)){f5J.wxVkey=1
}
f5J.wxXCkey=1
}
o4J.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/welfare/components/auto-banner/index.wxml'] = [$gwx2_XC_54, './activity-package/welfare/components/auto-banner/index.wxml'];else __wxAppCode__['activity-package/welfare/components/auto-banner/index.wxml'] = $gwx2_XC_54( './activity-package/welfare/components/auto-banner/index.wxml' );
	;__wxRoute = "activity-package/welfare/components/auto-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/welfare/components/auto-banner/index.js";define("activity-package/welfare/components/auto-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../service/location.js")),a=s(require("../../../../requests/request.js")),n=s(require("../../../../utils/debounce.js")),i=s(require("../../../../utils/util.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({properties:{},data:{banners:[],currentIndex:0},lifetimes:{attached:function(){this.getBaseData()}},methods:{getBaseData:function(){var n=this;return t(e().mark((function t(){var i,s,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getArea();case 3:return i=e.sent,e.next=6,a.default.getSwiperHadActivity({data:{cityid:i.cityid,province:i.provinceid,cid:"wxcar",clientType:121,status:0}});case 6:if(!(s=e.sent).returncode){e.next=9;break}throw s;case 9:u=s.result.slist,n.setData({banners:u}),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(0);case 15:case"end":return e.stop()}}),t,null,[[0,13]])})))()},swiperChange:function(e){var t=e.detail.current;this.setData({currentIndex:parseInt(t)})},toNext:(0,n.default)((function(e){var t=e.currentTarget.dataset.item;getApp().AH_STAT.Event.stat("evt","click","auto_reg_first_page_click",{typeid:5}),i.default.sweetJumpToNext(t)}),500)}});
},{isPage:false,isComponent:true,currentFile:'activity-package/welfare/components/auto-banner/index.js'});require("activity-package/welfare/components/auto-banner/index.js");