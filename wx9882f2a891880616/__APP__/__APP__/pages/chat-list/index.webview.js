$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([1,false])
Z([3,'消息'])
Z([3,'handleRefresh'])
Z([3,'handleLoadMore'])
Z([[7],[3,'loadingProps']])
Z([[4],[[5],[[5],[[5],[[5],[1,'下拉刷新']],[1,'松手刷新']],[1,'']],[1,'刷新完成']]])
Z(z[1])
Z([[7],[3,'isRefreshing']])
Z([3,'body'])
Z([[7],[3,'isShowRobotFollow']])
Z([3,'follow-view'])
Z([3,'follow-view-tx'])
Z([3,'关注闲鱼官方小助手，不错过买卖消息'])
Z([3,'flex-grow: 1;'])
Z([3,'handleJumpRobot'])
Z([3,'follow-view-button'])
Z([3,'关注'])
Z([3,'handleCloseRobot'])
Z([3,'follow-view-cancel'])
Z([3,'https://gw.alicdn.com/imgextra/i1/O1CN01vvvYJ61nxxHkVg4Gw_!!6000000005157-2-tps-60-60.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFollow']]],[[7],[3,'needShowFollow']]])
Z(z[11])
Z(z[12])
Z([3,' 关注闲鱼公众号，不错过询单消息'])
Z(z[14])
Z([3,'handleJumpFollow'])
Z(z[16])
Z(z[17])
Z([3,'handleCloseFollow'])
Z(z[19])
Z(z[20])
Z([[7],[3,'dataSource']])
Z([3,'id'])
Z([3,'onItemAppear'])
Z([3,'onItemTap'])
Z([[7],[3,'item']])
Z([1,true])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,3]])
Z(z[36])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,6]])
Z(z[36])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z(z[36])
Z([[12],[[6],[[7],[3,'index']],[3,'noChatSession']],[[5],[[7],[3,'dataSource']]]])
Z([3,'empty'])
Z([3,'暂时没有聊天消息哦'])
Z([[7],[3,'loadError']])
Z(z[4])
Z([[7],[3,'hasMore']])
Z([[7],[3,'robotHelperData']])
Z([[7],[3,'isError']])
Z([3,'刷新'])
Z(z[3])
Z([3,'这里信息量太大，给我点时间准备下嘛~'])
Z([3,'页面加载失败，请刷新重试'])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([3,'登录'])
Z([3,'handleJumpLogin'])
Z([3,'您还没有登录，请登录后查看消息'])
Z([3,'暂无法查看消息'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/chat-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var o4U=_n('view')
_rz(z,o4U,'class',0,e,s,gg)
var l7U=_mz(z,'navbar',['showBackIcon',1,'title',1],[],e,s,gg)
_(o4U,l7U)
var a8U=_mz(z,'t-pull-down-refresh',['bind:refresh',3,'bind:scrolltolower',1,'loadingProps',2,'loadingTexts',3,'showScrollbar',4,'value',5],[],e,s,gg)
var t9U=_mz(z,'scroll-view',['scrollY',-1,'class',9],[],e,s,gg)
var e0U=_v()
_(t9U,e0U)
if(_oz(z,10,e,s,gg)){e0U.wxVkey=1
var oBV=_n('view')
_rz(z,oBV,'class',11,e,s,gg)
var xCV=_n('text')
_rz(z,xCV,'class',12,e,s,gg)
var oDV=_oz(z,13,e,s,gg)
_(xCV,oDV)
_(oBV,xCV)
var fEV=_n('view')
_rz(z,fEV,'style',14,e,s,gg)
_(oBV,fEV)
var cFV=_mz(z,'view',['bind:tap',15,'class',1],[],e,s,gg)
var hGV=_oz(z,17,e,s,gg)
_(cFV,hGV)
_(oBV,cFV)
var oHV=_mz(z,'image',['bind:tap',18,'class',1,'src',2],[],e,s,gg)
_(oBV,oHV)
_(e0U,oBV)
}
else if(_oz(z,21,e,s,gg)){e0U.wxVkey=2
var cIV=_n('view')
_rz(z,cIV,'class',22,e,s,gg)
var oJV=_n('text')
_rz(z,oJV,'class',23,e,s,gg)
var lKV=_oz(z,24,e,s,gg)
_(oJV,lKV)
_(cIV,oJV)
var aLV=_n('view')
_rz(z,aLV,'style',25,e,s,gg)
_(cIV,aLV)
var tMV=_mz(z,'view',['bind:tap',26,'class',1],[],e,s,gg)
var eNV=_oz(z,28,e,s,gg)
_(tMV,eNV)
_(cIV,tMV)
var bOV=_mz(z,'image',['bind:tap',29,'class',1,'src',2],[],e,s,gg)
_(cIV,bOV)
_(e0U,cIV)
}
var oPV=_v()
_(t9U,oPV)
var xQV=function(fSV,oRV,cTV,gg){
var oVV=_mz(z,'appear',['bind:appear',34,'bind:tap',1,'data-item',2,'noRepeat',3],[],fSV,oRV,gg)
var cWV=_v()
_(oVV,cWV)
if(_oz(z,38,fSV,oRV,gg)){cWV.wxVkey=1
var oXV=_n('system-notice-card')
_rz(z,oXV,'sessionInfo',39,fSV,oRV,gg)
_(cWV,oXV)
}
else if(_oz(z,40,fSV,oRV,gg)){cWV.wxVkey=2
var lYV=_n('reply-notice-card')
_rz(z,lYV,'sessionInfo',41,fSV,oRV,gg)
_(cWV,lYV)
}
else if(_oz(z,42,fSV,oRV,gg)){cWV.wxVkey=3
var aZV=_n('im-card')
_rz(z,aZV,'sessionInfo',43,fSV,oRV,gg)
_(cWV,aZV)
}
cWV.wxXCkey=1
cWV.wxXCkey=3
cWV.wxXCkey=3
cWV.wxXCkey=3
_(cTV,oVV)
return cTV
}
oPV.wxXCkey=4
_2z(z,32,xQV,e,s,gg,oPV,'item','index','id')
var bAV=_v()
_(t9U,bAV)
if(_oz(z,44,e,s,gg)){bAV.wxVkey=1
var t1V=_n('view')
_rz(z,t1V,'class',45,e,s,gg)
var e2V=_n('empty')
_rz(z,e2V,'title',46,e,s,gg)
_(t1V,e2V)
_(bAV,t1V)
}
else if(_oz(z,47,e,s,gg)){bAV.wxVkey=2
var b3V=_n('load-error')
_rz(z,b3V,'bind:click',48,e,s,gg)
_(bAV,b3V)
}
else if(_oz(z,49,e,s,gg)){bAV.wxVkey=3
var o4V=_n('load-more')
_(bAV,o4V)
}
else{bAV.wxVkey=4
var x5V=_n('no-more')
_(bAV,x5V)
}
var o6V=_n('robot-helper-pop')
_rz(z,o6V,'robotData',50,e,s,gg)
_(t9U,o6V)
e0U.wxXCkey=1
bAV.wxXCkey=1
bAV.wxXCkey=3
bAV.wxXCkey=3
bAV.wxXCkey=3
bAV.wxXCkey=3
_(a8U,t9U)
_(o4U,a8U)
var c5U=_v()
_(o4U,c5U)
if(_oz(z,51,e,s,gg)){c5U.wxVkey=1
var f7V=_mz(z,'full-screen-state',['actionTx',52,'bind:action',1,'subTitle',2,'title',3],[],e,s,gg)
_(c5U,f7V)
}
var o6U=_v()
_(o4U,o6U)
if(_oz(z,56,e,s,gg)){o6U.wxVkey=1
var c8V=_mz(z,'full-screen-state',['actionTx',57,'bind:action',1,'subTitle',2,'title',3],[],e,s,gg)
_(o6U,c8V)
}
c5U.wxXCkey=1
c5U.wxXCkey=3
o6U.wxXCkey=1
o6U.wxXCkey=3
_(r,o4U)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/chat-list/index.wxml'] = [$gwx_XC_48, './pages/chat-list/index.wxml'];else __wxAppCode__['pages/chat-list/index.wxml'] = $gwx_XC_48( './pages/chat-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/chat-list/index.wxss'] = setCssToHead([".",[1],"page{display:flex;flex-direction:column;height:100vh;width:100vw}\n.",[1],"body{margin-top:",[0,16],";overflow-y:scroll;width:100vw}\n.",[1],"follow-view{align-items:center;background:#faf7dd;display:flex;flex-direction:row;height:",[0,88],";justify-content:flex-start;width:100%}\n.",[1],"follow-view-button{align-items:center;background-color:#ffe60f;border-radius:",[0,28],";color:#1f1f1f;display:flex;font-size:",[0,24],";font-weight:500;height:",[0,56],";justify-content:center;line-height:",[0,32],";width:",[0,112],"}\n.",[1],"follow-view-cancel{height:",[0,34],";margin-left:",[0,28],";margin-right:",[0,28],";width:",[0,34],"}\n.",[1],"follow-view-tx{color:#d67b00;font-family:PingFangSC;font-size:",[0,28],";font-weight:400;height:",[0,40],";margin-left:",[0,32],"}\n.",[1],"empty{margin-top:",[0,250],"}\n",],undefined,{path:"./pages/chat-list/index.wxss"});
}