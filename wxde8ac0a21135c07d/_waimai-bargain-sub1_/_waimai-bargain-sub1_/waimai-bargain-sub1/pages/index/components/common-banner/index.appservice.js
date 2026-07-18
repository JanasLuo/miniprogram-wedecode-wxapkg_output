$gwx48_XC_133=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_133 || [];
function gz$gwx48_XC_133_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_133_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_133_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_133_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'listData']],[[6],[[7],[3,'listData']],[3,'length']]])
Z([[7],[3,'autoplay']])
Z([3,'onClickBanner'])
Z([[7],[3,'circular']])
Z([[7],[3,'dotsBottom']])
Z([[7],[3,'entryCode']])
Z([[7],[3,'innerIndex']])
Z([[7],[3,'innerStyle']])
Z([[7],[3,'interval']])
Z([[7],[3,'isStorage']])
Z([[7],[3,'listData']])
Z([[7],[3,'source']])
Z([[7],[3,'wrapperStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_133_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_133_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_133=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_133=true;
var x=['./waimai-bargain-sub1/pages/index/components/common-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_133_1()
var aB6=_v()
_(r,aB6)
if(_oz(z,0,e,s,gg)){aB6.wxVkey=1
var tC6=_mz(z,'ad-swiper',['autoplay',1,'bind:clickBanner',1,'circular',2,'dotsBottom',3,'entryCode',4,'innerIndex',5,'innerStyle',6,'interval',7,'isStorage',8,'listData',9,'source',10,'wrapperStyle',11],[],e,s,gg)
_(aB6,tC6)
}
aB6.wxXCkey=1
aB6.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_133";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_133();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/components/common-banner/index.wxml'] = [$gwx48_XC_133, './waimai-bargain-sub1/pages/index/components/common-banner/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/components/common-banner/index.wxml'] = $gwx48_XC_133( './waimai-bargain-sub1/pages/index/components/common-banner/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/components/common-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/components/common-banner/index.js";define("waimai-bargain-sub1/pages/index/components/common-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../utils/bargainNavigate.js"),i=require("../../../../adapter/base/baseComponent/index.js"),t=require("../../../../utils/waimai-version.js");(0,i.baseComponent)({properties:{innerIndex:{type:Number,value:999},stringListData:{type:String,value:"",observer:function(e){var i=null;if(e&&"string"==typeof e)try{var t;i=null===(t=JSON.parse(e))||void 0===t?void 0:t.module_list}catch(e){this.$base.warn("数据解析报错 ".concat(JSON.stringify(e)," "),"D")}this.setData({listData:i})}},wrapUpModuleData:{type:Object,value:null,observer:function(e){this.setData({listData:null==e?void 0:e.module_list,entryCode:null==e?void 0:e.code})}},isStorage:{type:Boolean,value:!1}},data:{index_cid:"c_waimai_4doz7gra",autoplay:!0,interval:5e3,dotsBottom:"36rpx",source:"index",wrapperStyle:"background-color:transparent;margin:0;padding:12rpx 0;display: flex;justify-content: center;box-sizing: content-box;height:190rpx;z-index: 19;",innerStyle:"width:702rpx;height:190rpx;margin:0;",listData:null,circular:!0},methods:{onClickBanner:function(i){var a=i.detail.link;a&&(this.$base.lxmc("b_waimai_54ib6urf_mc",this.data.index_cid,{position:this.data.innerIndex,layout_type:(0,t.getDefaultAppVersion)(),channel_id:(0,t.getVersionChannelCode)(),wm_client:1,index:Number(i.detail.index)+1||"",activity_id:i.detail.actid||"",source_type:4,pic_id:i.detail.picid,resource_id:i.detail.resourceid,cold_boot:this.isBaopinBannerTriggle(i.detail.actid,i.detail.picid)?1:0,entry_code:i.detail.entryCode,is_storage:this.data.isStorage}),(0,e.generalNavigate)({url:a}))},isBaopinBannerTriggle:function(e,i){return!("pinhaofan_bao_pin_group"!==e||!i||this.$base.getObserverData("baopin_banner_mc")||(this.$base.setObserverData("baopin_banner_mc",!0),0))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/components/common-banner/index.js'});require("waimai-bargain-sub1/pages/index/components/common-banner/index.js");