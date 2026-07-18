$gwx5_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_38 || [];
function gz$gwx5_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_38=true;
var x=['./sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_38_1()
var oFQ=_v()
_(r,oFQ)
if(_oz(z,0,e,s,gg)){oFQ.wxVkey=1
}
oFQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'] = [$gwx5_XC_38, './sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'];else __wxAppCode__['sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml'] = $gwx5_XC_38( './sub-activity-inner/spell-lucky/components/guide-share-pop/index.wxml' );
	;__wxRoute = "sub-activity-inner/spell-lucky/components/guide-share-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-activity-inner/spell-lucky/components/guide-share-pop/index.js";define("sub-activity-inner/spell-lucky/components/guide-share-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../log.js"),i=e(require("../../../../utils/mix.js")),o=e(require("../../subNotice.js")),a={properties:{isShow:{type:Boolean,value:!1},activityInfo:{type:Object,value:{totalAmount:0,couponCount:0,remainCouponCount:0,guideSharePop:{buttonName:"",desc:"",icon:"",title:"",popIcon:null}}}},attached:function(){this.getQuerySubNoticeInfo(),(0,t.awardLx)({type:"view",data:{activity_user_type:this.properties.activityInfo.owner?1:2},bid:"b_waimai_sve8o7ao_mv"})},methods:{onClosePop:function(){(0,t.awardLx)({type:"click",data:{activity_user_type:this.properties.activityInfo.owner?1:2},bid:"b_waimai_kbgk234r_mc"}),this.triggerEvent("closeGuideSharePop")},onShareClick:function(){this.showAllow(),(0,t.awardLx)({type:"click",data:{activity_user_type:this.properties.activityInfo.owner?1:2},bid:"b_waimai_sve8o7ao_mc"})}}};require("../../../../npm/@sgfe/sg-replace-comp/index.js").component((0,i.default)(a,o.default));
},{isPage:false,isComponent:true,currentFile:'sub-activity-inner/spell-lucky/components/guide-share-pop/index.js'});require("sub-activity-inner/spell-lucky/components/guide-share-pop/index.js");