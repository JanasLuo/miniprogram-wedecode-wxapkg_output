$gwx65_XC_151=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_151 || [];
function gz$gwx65_XC_151_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_151_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_151_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_151_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowWlwc']])
Z([[7],[3,'scrollAnimation']])
Z([3,'onClickWlwcEntrance'])
Z([a,[3,'container '],[[2,'?:'],[[7],[3,'isIpx']],[1,'container-iphoneX'],[1,'']]])
Z([[2,'?:'],[[7],[3,'gray']],[[7],[3,'grayString']],[1,'']])
Z([3,'onViewWlwcEntrance'])
Z([3,'img breatheAnimation'])
Z([[7],[3,'picUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_151_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_151_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_151=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_151=true;
var x=['./waimai-mt/pages/index/components/wlwcEntrance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_151_1()
var h57=_v()
_(r,h57)
if(_oz(z,0,e,s,gg)){h57.wxVkey=1
var o67=_mz(z,'view',['animation',1,'bindtap',1,'class',2,'style',3],[],e,s,gg)
var c77=_n('midas-simple')
_rz(z,c77,'bind:impressionend',5,e,s,gg)
var o87=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(c77,o87)
_(o67,c77)
_(h57,o67)
}
h57.wxXCkey=1
h57.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_151";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_151();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/wlwcEntrance/index.wxml'] = [$gwx65_XC_151, './waimai-mt/pages/index/components/wlwcEntrance/index.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/wlwcEntrance/index.wxml'] = $gwx65_XC_151( './waimai-mt/pages/index/components/wlwcEntrance/index.wxml' );
	;__wxRoute = "waimai-mt/pages/index/components/wlwcEntrance/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/pages/index/components/wlwcEntrance/index.js";define("waimai-mt/pages/index/components/wlwcEntrance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../mt-app-adaptor.js"),t=e.Component,r=e.wx,a=require("../../../../npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),i=a(require("../../../../npm/babel/runtime7_2_0/helpers/extends.js")),s=a(require("../../../../npm/babel/runtime7_2_0/regenerator/index.js")),n=require("../../../../components/login-sdkV2/index.js"),c=a(require("./index.outlet.js")),o=require("../../utils.js"),l=require("../../../../utils/rice-route.js").getRiceURL,u=require("../../../../api/getWlwcCommonParams.js").getWlwcCommonParams,d=require("../../../../api/index.js").teamEntry,p=require("../../../../utils/lx.js"),h=require("../../../../utils/ipx.js");t({properties:{gray:{type:Boolean,value:!1},graystring:{type:String,value:"filter: grayscale(0.95);"}},data:{picUrl:"",clickUrl:"",crowdId:"",resourceId:"",isShowWlwc:!1,isIpx:h()},attached:function(){this.scrollAnimation=r.createAnimation({duration:480}),this.getTeamEntryRequest(),c.default.set(this.getTeamEntryRequest.bind(this))},detached:function(){c.default.restore()},methods:{onViewWlwcEntrance:function(){p.lxMge.view({val_bid:"b_waimai_j1d73hxc_mv",activity_id:"-1",receive_user_type:this.data.crowdId?this.data.crowdId:"-1",task_code:this.data.resourceId?this.data.resourceId:"-1"})},onClickWlwcEntrance:function(){var e,t;return s.default.async((function(a){for(;;)switch(a.prev=a.next){case 0:return p.lxMge.click({val_bid:"b_waimai_36i6a1et_mc",activity_id:"-1",receive_user_type:this.data.crowdId?this.data.crowdId:"-1",task_code:this.data.resourceId?this.data.resourceId:"-1"}),e=(0,o.formatUrl)(this.data.clickUrl,{entryId:"b_waimai_36i6a1et_mc"}),t=l(e),a.next=6,s.default.awrap(n.loginPlugin.isLogin());case 6:if(!a.sent){a.next=10;break}return r.navigateTo({url:t}),a.abrupt("return");case 10:return a.next=12,s.default.awrap(n.loginPlugin.wxLogin({waitBack:!0}));case 12:r.navigateTo({url:e});case 13:case"end":return a.stop()}}),null,this)},scrollAnimation:{},scrollEntrance:function(e){e?this.scrollAnimation.translateX(49).opacity(.7).step():this.scrollAnimation.translateX(0).opacity(1).step(),this.setData({scrollAnimation:this.scrollAnimation.export()})},getTeamEntryRequest:function(){var e,t=this;return s.default.async((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,s.default.awrap(u());case 2:e=r.sent,d((0,i.default)({},e)).then((function(e){if(e)try{var r=(JSON.parse(e)||{}).module_list;if(!r||r&&0===r.length)t.setData({isShowWlwc:!1});else{var a=r[0]||{},i=a.resource_id,s=a.json_data||{},n=s.pic_url,c=s.click_url,o=s.crowd_id;t.setData({isShowWlwc:!0,picUrl:n,clickUrl:c,crowdId:o,resourceId:i})}}catch(e){t.setData({isShowWlwc:!1})}else t.setData({isShowWlwc:!1})})).catch((function(e){t.setData({isShowWlwc:!1})}));case 4:case"end":return r.stop()}}))}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/pages/index/components/wlwcEntrance/index.js'});require("waimai-mt/pages/index/components/wlwcEntrance/index.js");