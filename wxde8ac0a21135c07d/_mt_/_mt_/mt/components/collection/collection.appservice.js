$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCollect'])
Z([a,[3,'collect-icon '],[[2,'?:'],[[7],[3,'bigIcon']],[1,'collect-icon-big'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSideBarCollect']],[1,'side-bar-collect-icon'],[[2,'?:'],[[7],[3,'isBottomTabs']],[1,'bottom-collect-icon'],[1,'']]]])
Z([[2,'?:'],[[7],[3,'isCollected']],[[7],[3,'activeCollectIcon']],[[7],[3,'defaultCollectIcon']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./mt/components/collection/collection.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var xC=_n('form')
_rz(z,xC,'bindsubmit',0,e,s,gg)
var oD=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xC,oD)
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/collection/collection.wxml'] = [$gwx16_XC_0, './mt/components/collection/collection.wxml'];else __wxAppCode__['mt/components/collection/collection.wxml'] = $gwx16_XC_0( './mt/components/collection/collection.wxml' );
	;__wxRoute = "mt/components/collection/collection";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/collection/collection.js";define("mt/components/collection/collection.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),e=require("../../../utils/pt-report.js"),o=e.recordAction,a=e.reduceAction,i=require("../../../utils/raptor-click-keys.js"),n=i.dzPoiCollectClick,l=i.foodPoiCollectClick,s=require("../../../utils/util.js"),c=getApp(),r="https://apimobile.meituan.com/group/v1/user/";Component({properties:{oId:{type:String},type:{type:Number},uniqueType:{type:Number},pageSource:{type:String,value:""},bigIcon:{type:Boolean,value:!1},defaultCollectIcon:{type:String,value:"https://p0.meituan.net/codeman/90dd84637df5fca6ef4afe9c357bd2f02969.png"},activeCollectIcon:{type:String,value:"https://p1.meituan.net/travelcube/5ec8b11be29a83a56f426a52693d26d31958.png"},isSideBarCollect:{type:Boolean,value:!1},isBottomTabs:{type:Boolean,value:!1}},externalClasses:["collection-icon-class"],attached:function(){this.triggerEvent("topBarCollentMV")},ready:function(){console.log("000000000",this.properties.oId),this.getCollectStatus(this.properties.oId)},data:{isCollected:!1},methods:{handleCollect:function(){var e=this,i="dzpoi"===this.properties.pageSource?n:l;o(i,{type:"func"});var p=[],u=[];p.push(this.properties.oId),u.push("".concat(this.properties.oId,"_").concat(this.properties.uniqueType)),this.getToken().then((function(o){if(o)if(e.data.isCollected){var n="".concat(r).concat(c.globalData.userId,"/delCollections");c.getCityInfo().then((function(o){s.request({url:n,data:{token:c.globalData.token,ci:o.id,type:e.properties.type,ids:p,deleteIds:u},method:"POST",type:"form",success:function(o){o&&o.data&&1==o.data.code&&(t.showToast({image:"../../imgs/pop_star.png",title:"取消收藏成功"}),e.setData({isCollected:!1}))}})}))}else{var l="".concat(r).concat(c.globalData.userId,"/addCollections");c.getCityInfo().then((function(o){s.request({url:l,data:{token:c.globalData.token,ci:o.id,type:e.properties.uniqueType,ids:p},type:"form",method:"POST",success:function(o){o&&o.data&&1==o.data.code&&(t.showToast({image:"../../imgs/pop_star_hot.png",title:"收藏成功"}),e.setData({isCollected:!0}))}})}))}else c.login((function(){e.getCollectStatus(e.properties.oId)}));a(i,{type:"func",val:1}),e.triggerEvent("handleCollect",{isCollected:!e.data.isCollected})}))},getCollectStatus:function(t){var e=this,o=[];o.push(t),this.getToken().then((function(a){if(a){var i="".concat(r).concat(c.globalData.userId,"/checkCollections");s.request({url:i,query:{token:c.globalData.token,type:e.properties.uniqueType,ids:o},method:"GET",success:function(o){if(o&&o.data&&1==o.data.code){var a=!1;o.data.data instanceof Array&&(a=o.data.data.filter((function(e){return e==t})).length>0),e.setData({isCollected:a})}}})}else e.setData({isCollected:!1})}))},getToken:function(){var t=c.globalData.token;return new Promise((function(e){t?e(t):c.getAuthInfo().then((function(){e(c.globalData.token)}))}))}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/collection/collection.js'});require("mt/components/collection/collection.js");