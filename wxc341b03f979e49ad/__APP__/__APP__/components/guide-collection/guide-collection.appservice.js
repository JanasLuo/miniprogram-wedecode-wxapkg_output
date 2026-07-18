$gwx_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_30 || [];
function gz$gwx_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'mode']],[1,2]],[1,'guide-collection-mask-comp'],[1,'guide-collection-bubble-comp guide-bubble-anim']])
Z([[2,'||'],[[2,'=='],[[7],[3,'mode']],[1,0]],[[2,'=='],[[7],[3,'mode']],[1,1]]])
Z([[2,'=='],[[7],[3,'mode']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_30=true;
var x=['./components/guide-collection/guide-collection.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_30_1()
var h9O=_v()
_(r,h9O)
if(_oz(z,0,e,s,gg)){h9O.wxVkey=1
var o0O=_n('view')
_rz(z,o0O,'class',1,e,s,gg)
var cAP=_v()
_(o0O,cAP)
if(_oz(z,2,e,s,gg)){cAP.wxVkey=1
}
var oBP=_v()
_(o0O,oBP)
if(_oz(z,3,e,s,gg)){oBP.wxVkey=1
}
cAP.wxXCkey=1
oBP.wxXCkey=1
_(h9O,o0O)
}
h9O.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/guide-collection/guide-collection.wxml'] = [$gwx_XC_30, './components/guide-collection/guide-collection.wxml'];else __wxAppCode__['components/guide-collection/guide-collection.wxml'] = $gwx_XC_30( './components/guide-collection/guide-collection.wxml' );
	;__wxRoute = "components/guide-collection/guide-collection";__wxRouteBegin = true;__wxAppCurrentFile__="components/guide-collection/guide-collection.js";define("components/guide-collection/guide-collection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../api/index.js"),a=require("../../adapter/index.js"),s=require("../../api/analytics.js").event;require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{curPage:{type:String,value:""},mode:{type:Number,value:0}},data:{isShow:!1,guideText:"",pictureUrl:""},ready:function(){this.cid="",this.viewBid="",this.clickBid="",this.pageCode="",this.initPageCode(),this.getGuideInfo()},methods:{isMeetingConditions:function(e){var i=!1,t=a.Storage.getStorageSync("guide_collect_info"),s=t&&t.sceneTime;return(s=s?parseInt(s,0):0)||(i=!0),parseInt((new Date).getTime(),0)-s>2592e6&&(i=!0),1001!==e&&1089!==e&&1104!==e||a.Storage.setStorage("guide_collect_info",{sceneTime:(new Date).getTime()}),i},getGuideInfo:function(){var r=this;return i(e().mark((function i(){var c,n,o,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,a.getScene)();case 2:c=e.sent,n=r.isMeetingConditions(c),"ios"===(o=wx.getSystemInfoSync().platform)&&(o="iphone"),d={params:{sceneCode:c,pageCode:r.pageCode,wx_ctype:o.toLowerCase()},success:function(e){e&&e.isGuide&&n?(s({event_type:"view",c_id:r.cid,val_bid:r.viewBid}),r.setData({isShow:!0,guideText:e.guideText,pictureUrl:e.pictureUrl?e.pictureUrl:"https://p0.meituan.net/scarlett/c6d08489e0566c05cdfafe2311271e3933974.png"}),r.triggerEvent("showCbk",{},{})):r.hideGuide()},failed:function(){r.hideGuide()}},r.fetchData(t.guideCollectionInfo,d);case 8:case"end":return e.stop()}}),i)})))()},fetchData:function(t,a){return i(e().mark((function i(){var s,r,c,n,o,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=a.params,r=void 0===s?{}:s,c=a.success,n=a.failed,e.prev=1,e.t0=c,!e.t0){e.next=9;break}return e.t1=c,e.next=7,t(r);case 7:e.t2=e.sent,(0,e.t1)(e.t2);case 9:e.next=16;break;case 11:e.prev=11,e.t3=e.catch(1),o=e.t3.code,d=e.t3.message,n&&n(o,d);case 16:case"end":return e.stop()}}),i,null,[[1,11]])})))()},initPageCode:function(){switch(this.viewBid="b_waimai_zd7vzaay_mv",this.clickBid="b_waimai_lu9b2k8i_mc",this.properties.curPage){case"index":this.pageCode=101,this.cid="c_eylrfbgq";break;case"orderList":this.pageCode=102,this.cid="c_mxd1dh33";break;case"orderDetial":this.pageCode=103,this.cid="c_rthivpzx";break;case"sharePage":case"shareInit":this.pageCode=104,this.cid="c_yuoyzffi";break;case"mine":this.pageCode=105,this.cid="c_sdpl00s9";break;case"restaurant":this.pageCode=106,this.cid="c_00ft84vx";break;case"goodsDetail":this.pageCode=107,this.cid="c_waimai_4bfq4mhm"}},onClickClose:function(){s({event_type:"click",val_cid:this.cid,val_bid:this.clickBid}),this.hideGuide()},hideGuide:function(){this.setData({isShow:!1}),this.triggerEvent("closeCbk",{},{})}}});
},{isPage:false,isComponent:true,currentFile:'components/guide-collection/guide-collection.js'});require("components/guide-collection/guide-collection.js");