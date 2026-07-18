$gwx58_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_85 || [];
function gz$gwx58_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'activityInfo']],[3,'isJoined']],[[2,'||'],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,3]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'status']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_85=true;
var x=['./shangou2/sub-activity-inner/spell-lucky/components/button-action/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_85_1()
var x7SB=_v()
_(r,x7SB)
if(_oz(z,0,e,s,gg)){x7SB.wxVkey=1
}
x7SB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/sub-activity-inner/spell-lucky/components/button-action/index.wxml'] = [$gwx58_XC_85, './shangou2/sub-activity-inner/spell-lucky/components/button-action/index.wxml'];else __wxAppCode__['shangou2/sub-activity-inner/spell-lucky/components/button-action/index.wxml'] = $gwx58_XC_85( './shangou2/sub-activity-inner/spell-lucky/components/button-action/index.wxml' );
	;__wxRoute = "shangou2/sub-activity-inner/spell-lucky/components/button-action/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/sub-activity-inner/spell-lucky/components/button-action/index.js";define("shangou2/sub-activity-inner/spell-lucky/components/button-action/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,i=t(require("../../view_click.js")),e=t(require("../../../../../shangou/utils/mix.js")),s=t(require("../../subNotice.js")),n={properties:{activityInfo:{type:Object,value:{pageStyleExp:"exp3",isJoined:!1,status:0,owner:!1,customerStartLimit:!1,customerStartDesc:"ssssssss",fissionButton:!0,couponCount:5,ongoingTeam:null,fissionPop:{gainLimit:0},shareButton:"origin_button"}}},attached:function(){this.getQuerySubNoticeInfo(),this._lxViewClick("view","b_waimai_l5wpzvel_mv",{button_status:this.getFirstButtonStatus()}),this.isShowSecondBtn()&&this._lxViewClick("view","b_waimai_zkpexllo_mv",{button_status:this.getSecondButtonStatus()})},data:{},methods:{isShowSecondBtn:function(){var t=this.properties.activityInfo,i=t.status,e=t.fissionButton,s=t.owner,n=t.ongoingTeam,o=!1;return t.isJoined&&(3===i||0===i&&!s)&&(n||e)&&(o=!0),o},getFirstButtonStatus:function(){var t=this.properties.activityInfo,i=t.status,e=t.fissionButton,s=t.owner,n=t.ongoingTeam,o=t.isJoined,u=t.shareButton,a=-999;return o&&0===i&&(a=2,"direct_button"===u&&(a=7)),o&&3===i&&(a=3,"direct_button"===u&&(a=7)),o&&1!==i&&2!==i||(n?a=4:e&&(a=s?6:5)),a},getSecondButtonStatus:function(){var t=this.properties.activityInfo,i=t.status,e=t.fissionButton,s=t.owner,n=t.ongoingTeam,o=-999;return(3===i||0===i&&!s)&&(n?o=1:e&&(o=s?3:2)),o},onTapButtonAction:function(t){var i=t.target.dataset.btnName;"firstBtn"===i&&this._lxViewClick("click","b_waimai_l5wpzvel_mc",{btn_type:2,button_status:this.getFirstButtonStatus()}),"secondBtn"===i&&this._lxViewClick("click","b_waimai_zkpexllo_mc",{btn_type:2,button_status:this.getSecondButtonStatus()}),"firstBtn"!==i||1!==this.getFirstButtonStatus()?this.triggerEvent("onTapButtonAction",t,{bubbles:!0,composed:!0}):this.showAllow()}}};Component((0,e.default)(n,i.default,s.default));
},{isPage:false,isComponent:true,currentFile:'shangou2/sub-activity-inner/spell-lucky/components/button-action/index.js'});require("shangou2/sub-activity-inner/spell-lucky/components/button-action/index.js");