$gwx59_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_6 || [];
function gz$gwx59_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hasClosed']]])
Z([3,'onBoxClick'])
Z([3,'onCloseClick'])
Z([3,'reportLxMV'])
Z([a,[3,'activity-float-entrance-pit '],[[2,'?:'],[[7],[3,'isScrolling']],[1,'animate-right'],[1,'']]])
Z([3,'close-icon'])
Z([[7],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_6=true;
var x=['./sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_6_1()
var hWF=_v()
_(r,hWF)
if(_oz(z,0,e,s,gg)){hWF.wxVkey=1
var oXF=_mz(z,'float-layer',['showCloseBtn',-1,'bind:onBoxClick',1,'bind:onCloseClick',1,'bind:onComponentReady',2,'class',3,'customBtn',4,'srcImg',5],[],e,s,gg)
_(hWF,oXF)
}
hWF.wxXCkey=1
hWF.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.wxml'] = [$gwx59_XC_6, './sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.wxml'] = $gwx59_XC_6( './sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.js";define("sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../../@babel/runtime/helpers/typeof"),i=require("../../../../../shangou/adapter/index.js"),a=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),l=require("../../../../../shangou/api/analytics.js").event,n=i.wxAPI.navigateTo;Component({properties:{imgUrl:{type:String,default:""},activityUrl:{type:String,default:""},activityId:{type:String,default:""},stid:{type:String,default:""},extendField:{type:Array,default:""}},data:{isScrolling:!1,hasClosed:!0},ready:function(){if(!i.globalData.hasClosedDrugActivityFloat){this.setData({hasClosed:!1}),this.initScroll();var a=this.properties,l=a.activityId,n=a.stid,r=a.extendField,o="{}";try{o=r.buried_point||"{}","object"===e(o)&&(o=JSON.stringify(o))}catch(t){o="{}",console.log(t)}this.lxPointData=t({activity_id:l,stid:n},JSON.parse(o))}},detached:function(){this.offScroll()},methods:{initScroll:function(){var t=this;this.scrollListener=function(){t.setData({isScrolling:!0}),clearTimeout(t.animateTimer),t.animateTimer=setTimeout((function(){clearTimeout(t.animateTimer),t.animateTimer=null,t.setData({isScrolling:!1})}),1e3)},i.eventBus.on("drugChannel:onPageScroll",this.scrollListener)},offScroll:function(){clearTimeout(this.animateTimer),this.animateTimer=null,this.scrollListener&&i.eventBus.off("drugChannel:onPageScroll",this.scrollListener)},reportLxMV:function(){l({val_bid:"b_waimai_sg_b7z4qadu_mv",event_type:"view",val_lab:this.lxPointData})},onBoxClick:function(){var t=this.properties.activityUrl;l({val_bid:"b_waimai_sg_b7z4qadu_mc",event_type:"click",val_lab:this.lxPointData}),t&&(0===t.indexOf("http")?n({url:"".concat("/pages/web-view/web-view","?redirectUrl=").concat(encodeURIComponent(t)),notNeedAdapter:!1}):a.navigateTo({url:t}))},onCloseClick:function(){l({val_bid:"b_waimai_jk3qv6f4_mc",event_type:"click",val_lab:{cat_id:102530}}),i.globalData.hasClosedDrugActivityFloat=!0,this.setData({hasClosed:!0}),this.offScroll()}}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.js'});require("sub_drug/sub-drug-inner/channel-page/components/activity-float-entrance/index.js");