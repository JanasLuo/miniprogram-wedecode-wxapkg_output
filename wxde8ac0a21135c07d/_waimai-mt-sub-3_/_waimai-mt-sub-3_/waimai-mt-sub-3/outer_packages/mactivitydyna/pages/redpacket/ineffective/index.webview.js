$gwx68_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx68_XC_28 || [];
function gz$gwx68_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'https://p0.meituan.net/ingee/4cf2cbca4df5cafe8391e4b83479de572093.png'])
Z([3,'无效红包'])
Z([3,'ineffective-conatiner'])
Z([a,[3,'height: calc(100vh - '],[[7],[3,'navigateHeight']],[3,'px);']])
Z([[2,'==='],[[7],[3,'pageStatus']],[[6],[[6],[[7],[3,'constants']],[3,'pageStatus']],[3,'loading']]])
Z([3,'努力加载中...'])
Z([[2,'==='],[[7],[3,'pageStatus']],[[6],[[6],[[7],[3,'constants']],[3,'pageStatus']],[3,'error']]])
Z([3,'reloadCouponList'])
Z([[7],[3,'errorMsg']])
Z([[2,'==='],[[6],[[7],[3,'couponList']],[3,'length']],[1,0]])
Z([3,'height: 100%;'])
Z([3,'loadMoreCouponList'])
Z([3,'refreshCouponList'])
Z([3,'ineffective-scroller'])
Z([[7],[3,'scroll']])
Z([3,'placeholder'])
Z([a,[3,'width: 100%; height: '],z[3][2],[3,'px']])
Z([3,'list'])
Z([3,'inner'])
Z([3,'height:12rpx;'])
Z([[7],[3,'couponList']])
Z([3,'coupon_view_id'])
Z([3,'redpacket-item'])
Z([[6],[[6],[[7],[3,'constants']],[3,'isMemberType']],[[6],[[7],[3,'item']],[3,'coupon_logo_type']]])
Z([[7],[3,'businessType']])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'isTTSQNewVersion']],[[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'coupon_logo_type']],[[6],[[6],[[7],[3,'constants']],[3,'couponType']],[3,'DAY_DAY']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'is_buy_premium']],[1,1]]],[[2,'==='],[[6],[[7],[3,'item']],[3,'coupon_logo_type']],[[6],[[6],[[7],[3,'constants']],[3,'couponType']],[3,'TTSQ_DISCOUNT']]]]])
Z(z[24])
Z(z[25])
Z(z[26])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'logo_icon_url']],[1,'']])
Z([1,false])
Z([1,true])
Z(z[24])
Z(z[25])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx68_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx68_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx68_XC_28=true;
var x=['./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx68_XC_28_1()
var aBR=_mz(z,'navigation',['backIcon',0,'titleText',1],[],e,s,gg)
_(r,aBR)
var tCR=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var eDR=_v()
_(tCR,eDR)
if(_oz(z,4,e,s,gg)){eDR.wxVkey=1
var bER=_n('loading-view')
_rz(z,bER,'message',5,e,s,gg)
_(eDR,bER)
}
else if(_oz(z,6,e,s,gg)){eDR.wxVkey=2
var oFR=_mz(z,'error-view',['bindretry',7,'message',1],[],e,s,gg)
_(eDR,oFR)
}
else if(_oz(z,9,e,s,gg)){eDR.wxVkey=3
var xGR=_n('view')
_rz(z,xGR,'style',10,e,s,gg)
var oHR=_n('redpacket-empty')
_(xGR,oHR)
_(eDR,xGR)
}
else{eDR.wxVkey=4
var fIR=_mz(z,'wm-scroller',['bindloadMore',11,'bindrefresh',1,'class',2,'scrollOption',3],[],e,s,gg)
var cJR=_n('view')
_rz(z,cJR,'slot',15,e,s,gg)
var hKR=_n('view')
_rz(z,hKR,'style',16,e,s,gg)
_(cJR,hKR)
_(fIR,cJR)
var oLR=_mz(z,'view',['class',17,'slot',1],[],e,s,gg)
var cMR=_n('view')
_rz(z,cMR,'style',19,e,s,gg)
_(oLR,cMR)
var oNR=_v()
_(oLR,oNR)
var lOR=function(tQR,aPR,eRR,gg){
var oTR=_n('view')
_rz(z,oTR,'class',22,tQR,aPR,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,23,tQR,aPR,gg)){xUR.wxVkey=1
var oVR=_mz(z,'member-redpacket-cell',['businessType',24,'coupon',1,'index',2],[],tQR,aPR,gg)
_(xUR,oVR)
}
else if(_oz(z,27,tQR,aPR,gg)){xUR.wxVkey=2
var fWR=_mz(z,'ttsq-redpacket-cell',['businessType',28,'coupon',1,'index',2,'logoIconUrl',3,'showCouponAmountTag',4,'tagMove',5],[],tQR,aPR,gg)
_(xUR,fWR)
}
else{xUR.wxVkey=3
var cXR=_mz(z,'redpacket-cell',['businessType',34,'coupon',1,'index',2],[],tQR,aPR,gg)
_(xUR,cXR)
}
xUR.wxXCkey=1
xUR.wxXCkey=3
xUR.wxXCkey=3
xUR.wxXCkey=3
_(eRR,oTR)
return eRR
}
oNR.wxXCkey=4
_2z(z,20,lOR,e,s,gg,oNR,'item','index','coupon_view_id')
_(fIR,oLR)
_(eDR,fIR)
}
eDR.wxXCkey=1
eDR.wxXCkey=3
eDR.wxXCkey=3
eDR.wxXCkey=3
eDR.wxXCkey=3
_(r,tCR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx68_XC_28";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx68_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'] = [$gwx68_XC_28, './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'];else __wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml'] = $gwx68_XC_28( './waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxss'] = setCssToHead([[2,"./waimai-mt-sub-3/app.wxss"],".",[1],"ineffective-conatiner{height:100vh}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxss:1:3765)",{path:"./waimai-mt-sub-3/outer_packages/mactivitydyna/pages/redpacket/ineffective/index.wxss"});
}