$gwx69_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_24 || [];
function gz$gwx69_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'onBack'])
Z([3,'showPricacyModal'])
Z([3,'navBar'])
Z([[7],[3,'riderInfo']])
Z([3,'msgContent'])
Z([3,'scrollToUpper'])
Z([3,'handleScrollTouchStart'])
Z([3,'handleScroll'])
Z([3,'closePicModal'])
Z([1,true])
Z([[7],[3,'anchorId']])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([[7],[3,'enableScrollY']])
Z([a,[3,'top:'],[[7],[3,'navBarHeight']],[3,'px; position:absolute; height:'],[[6],[[7],[3,'heightInfo']],[3,'scrollHeight']],[3,'px; overflow-anchor: auto; padding-bottom: 18rpx; box-sizing: border-box; background-color: #EFEFEF;']])
Z([3,'handlePlayAudio'])
Z([3,'normalInfoHandle'])
Z([[7],[3,'cardMap']])
Z([[7],[3,'category']])
Z([[7],[3,'pageCommonParams']])
Z([[7],[3,'imDynamicCards']])
Z([[7],[3,'msgReadMap']])
Z([[7],[3,'messages']])
Z([3,'bubbleListAnchor'])
Z([a,[3,'width: 100%; height: '],[[7],[3,'autoHeight']]])
Z([3,'anchor'])
Z([3,'width: 100%;'])
Z([3,'bottomClick'])
Z([3,'sticky-area-bottom'])
Z([[2,'==='],[[6],[[7],[3,'enterMessageInfo']],[3,'status']],[[6],[[7],[3,'IEnter_Message_Status']],[3,'Enter']]])
Z([3,'handleKeyBoardHeightChange'])
Z([3,'handleSendMsg'])
Z([[7],[3,'focused']])
Z([[7],[3,'heightInfo']])
Z([[7],[3,'togglePicModal']])
Z([[2,'==='],[[6],[[7],[3,'enterMessageInfo']],[3,'status']],[[6],[[7],[3,'IEnter_Message_Status']],[3,'No_Enter']]])
Z([3,'message-no-enter'])
Z([a,[3,' '],[[6],[[7],[3,'enterMessageInfo']],[3,'text']],[3,' ']])
Z([3,'safe-area'])
Z([a,[3,'height: '],[[6],[[7],[3,'heightInfo']],[3,'safeAreaBottomHeight']],[3,'px; width: 100%']])
Z([[7],[3,'sendAgainInfo']])
Z([3,'handleSendMsgAgain'])
Z([[7],[3,'modalData']])
Z([[7],[3,'showReassignRiderDialog']])
Z([3,'handleShowReassignRiderDialog'])
Z([[7],[3,'reassignRiderDialogData']])
Z([[7],[3,'showPrivacy']])
Z([3,'handleMakePhoneCall'])
Z([3,'hidePrivacyModal'])
Z([[7],[3,'orderViewId']])
Z([3,'RUNNER'])
Z([[6],[[7],[3,'riderInfo']],[3,'target_phone']])
Z([[6],[[7],[3,'riderInfo']],[3,'user_phone']])
Z([[6],[[7],[3,'riderInfo']],[3,'use_privacy']])
Z([[10],[[7],[3,'error']]])
Z([3,'error'])
Z([[10],[[7],[3,'loadingGif']]])
Z([3,'loading-gif'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_24=true;
var x=['./waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml','../components/loading-gif/loading-gif.wxml','../components/error/error.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_24_1()
var t7P=e_[x[0]].i
_ai(t7P,x[1],e_,x[0],1,1)
_ai(t7P,x[2],e_,x[0],2,2)
var xAQ=_n('view')
_rz(z,xAQ,'class',0,e,s,gg)
var oBQ=_mz(z,'navBar',['bind:back',1,'bind:phoneClick',1,'id',2,'riderInfo',3],[],e,s,gg)
_(xAQ,oBQ)
var fCQ=_mz(z,'scroll-view',['bind:scrolltoupper',6,'bind:touchstart',1,'bindscroll',2,'bindtap',3,'scrollAnchoring',4,'scrollIntoView',5,'scrollTop',6,'scrollWithAnimation',7,'scrollY',8,'style',9],[],e,s,gg)
var cDQ=_mz(z,'bubbleList',['bind:handlePlayAudio',16,'bind:normalInfoHandle',1,'cardMap',2,'category',3,'commonParams',4,'imDynamicCards',5,'msgReadMap',6,'msgs',7],[],e,s,gg)
_(fCQ,cDQ)
var hEQ=_mz(z,'view',['id',24,'style',1],[],e,s,gg)
_(fCQ,hEQ)
var oFQ=_mz(z,'view',['id',26,'style',1],[],e,s,gg)
_(fCQ,oFQ)
_(xAQ,fCQ)
var cGQ=_mz(z,'view',['bindtap',28,'class',1],[],e,s,gg)
var oHQ=_v()
_(cGQ,oHQ)
if(_oz(z,30,e,s,gg)){oHQ.wxVkey=1
var aJQ=_mz(z,'messageEnterBox',['bind:keyBoardHeightChange',31,'bind:sendMsg',1,'focused',2,'heightInfo',3,'togglePicModal',4],[],e,s,gg)
_(oHQ,aJQ)
}
var lIQ=_v()
_(cGQ,lIQ)
if(_oz(z,36,e,s,gg)){lIQ.wxVkey=1
var tKQ=_n('view')
_rz(z,tKQ,'class',37,e,s,gg)
var eLQ=_oz(z,38,e,s,gg)
_(tKQ,eLQ)
_(lIQ,tKQ)
}
var bMQ=_mz(z,'view',['class',39,'style',1],[],e,s,gg)
_(cGQ,bMQ)
oHQ.wxXCkey=1
oHQ.wxXCkey=3
lIQ.wxXCkey=1
_(xAQ,cGQ)
_(r,xAQ)
var e8P=_v()
_(r,e8P)
if(_oz(z,41,e,s,gg)){e8P.wxVkey=1
var oNQ=_mz(z,'sendAgainModal',['bind:btntap',42,'modalData',1],[],e,s,gg)
_(e8P,oNQ)
}
var b9P=_v()
_(r,b9P)
if(_oz(z,44,e,s,gg)){b9P.wxVkey=1
var xOQ=_mz(z,'sendAgainModal',['bind:btntap',45,'modalData',1],[],e,s,gg)
_(b9P,xOQ)
}
var o0P=_v()
_(r,o0P)
if(_oz(z,47,e,s,gg)){o0P.wxVkey=1
var oPQ=_mz(z,'privacyCall',['bind:makePhoneCall',48,'bind:showModal',1,'orderViewId',2,'scene',3,'targetPhones',4,'userPhone',5,'usingPrivacy',6],[],e,s,gg)
_(o0P,oPQ)
}
var fQQ=_v()
_(r,fQQ)
var cRQ=_oz(z,56,e,s,gg)
var hSQ=_gd(x[0],cRQ,e_,d_)
if(hSQ){
var oTQ=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
fQQ.wxXCkey=3
hSQ(oTQ,oTQ,fQQ,gg)
gg.f=cur_globalf
}
else _w(cRQ,x[0],8,14)
var cUQ=_v()
_(r,cUQ)
var oVQ=_oz(z,58,e,s,gg)
var lWQ=_gd(x[0],oVQ,e_,d_)
if(lWQ){
var aXQ=_1z(z,57,e,s,gg) || {}
var cur_globalf=gg.f
cUQ.wxXCkey=3
lWQ(aXQ,aXQ,cUQ,gg)
gg.f=cur_globalf
}
else _w(oVQ,x[0],9,14)
var tYQ=_n('weapp-comp-privacy')
_(r,tYQ)
e8P.wxXCkey=1
e8P.wxXCkey=3
b9P.wxXCkey=1
b9P.wxXCkey=3
o0P.wxXCkey=1
o0P.wxXCkey=3
t7P.pop()
t7P.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml'] = [$gwx69_XC_24, './waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml'] = $gwx69_XC_24( './waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-rider/index.wxss'] = setCssToHead([[2,"./waimai-mt-sub-4/app.wxss"],".",[1],"container{flex-direction:column;height:100vh}\n.",[1],"sticky-area-top{display:block;position:sticky;top:0;width:",[0,750],";z-index:9998}\n.",[1],"bubble-list-container{height:",[0,800],"}\n.",[1],"bubble-list-inner{bottom:0;left:0;padding:0 ",[0,32],";position:absolute;right:0}\n.",[1],"sticky-area-bottom{background-color:#f6f6f6;bottom:0;left:0;position:fixed;right:0;z-index:100}\n.",[1],"message-no-enter{background-color:#f6f6f6;color:#575859;font-size:",[0,28],";font-weight:400;height:",[0,140],";line-height:",[0,140],";text-align:center}\n.",[1],"message-con{padding:0 ",[0,24],"}\n.",[1],"safe-area{background-color:#f6f6f6}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-mt-sub-4/packages/im/pages/im-rider/index.wxss:1:3765)",{path:"./waimai-mt-sub-4/packages/im/pages/im-rider/index.wxss"});
}