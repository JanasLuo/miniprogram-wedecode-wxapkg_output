$gwx49_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_39 || [];
function gz$gwx49_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'membercardData']],[3,'memberCardName']])
Z([3,'membershipCard'])
Z([[2,'!=='],[[6],[[7],[3,'membercardData']],[3,'chargeType']],[1,2]])
Z([[7],[3,'membercardData']])
Z([[7],[3,'shopId']])
Z(z[3])
Z(z[4])
Z([[6],[[7],[3,'membercardData']],[3,'memberRights']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_39=true;
var x=['./gcpoi/components/office-membership-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_39_1()
var a2T=_v()
_(r,a2T)
if(_oz(z,0,e,s,gg)){a2T.wxVkey=1
var t3T=_n('view')
_rz(z,t3T,'class',1,e,s,gg)
var e4T=_v()
_(t3T,e4T)
if(_oz(z,2,e,s,gg)){e4T.wxVkey=1
var b5T=_mz(z,'MembershipCard',['membercardData',3,'shopId',1],[],e,s,gg)
_(e4T,b5T)
}
else{e4T.wxVkey=2
var o6T=_mz(z,'PaidMemershipCard',['membercardData',5,'shopId',1],[],e,s,gg)
_(e4T,o6T)
}
var x7T=_n('MemberRights')
_rz(z,x7T,'memberRights',7,e,s,gg)
_(t3T,x7T)
e4T.wxXCkey=1
e4T.wxXCkey=3
e4T.wxXCkey=3
_(a2T,t3T)
}
a2T.wxXCkey=1
a2T.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/office-membership-card/index.wxml'] = [$gwx49_XC_39, './gcpoi/components/office-membership-card/index.wxml'];else __wxAppCode__['gcpoi/components/office-membership-card/index.wxml'] = $gwx49_XC_39( './gcpoi/components/office-membership-card/index.wxml' );
	;__wxRoute = "gcpoi/components/office-membership-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="gcpoi/components/office-membership-card/index.js";define("gcpoi/components/office-membership-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,a=require("../../../npm/@analytics/wechat-sdk/lib/index.js");Component({pageLifetimes:{show:function(){this.data.isFirstExpose||this.refreshModule()}},behaviors:[],properties:{shopId:{type:Number|String,observer:"queryPoiMemberModule"}},data:{membercardData:{},isFirstExpose:!0},moved:function(){},detached:function(){},methods:{queryPoiMemberModule:function(){var t={mtShopId:this.properties.shopId||"",dpShopId:""},o=this;e.request({url:"https://mapi.dianping.com/mapi/mpmct/member/poimembermodule",data:t,header:{isMicroMessenger:!0,appName:"meituan",token:getApp().globalData.token},method:"GET",success:function(e){if(e&&200===e.statusCode&&e.data&&200===e.data.code&&e.data.data.commonResp&&200===e.data.data.commonResp.code){var t=e.data.data,d=t.chargeType,r=t.tenantId,s=t.member;o.setData({membercardData:t}),e.data.data.memberCardName&&(a.moduleView("b_gc_h8skled9_mv",{card_type:2===d?1:0,card_id:r,poi_id:o.properties.shopId,status:s?1:0},{category:"gc"}),o.setData({isFirstExpose:!1}))}},fail:function(e){new Error(e||"接口请求出错")}})},refreshModule:function(){var a={mtShopId:this.properties.shopId||"",dpShopId:""},t=this;e.request({url:"https://mapi.dianping.com/mapi/mpmct/member/poimembermodule",data:a,header:{isMicroMessenger:!0,appName:"meituan",token:getApp().globalData.token},method:"GET",success:function(e){if(e&&200===e.statusCode&&e.data&&200===e.data.code&&e.data.data.commonResp&&200===e.data.data.commonResp.code){var a=e.data.data;t.setData({membercardData:a})}},fail:function(e){new Error(e||"接口请求出错")}})}}});
},{isPage:false,isComponent:true,currentFile:'gcpoi/components/office-membership-card/index.js'});require("gcpoi/components/office-membership-card/index.js");