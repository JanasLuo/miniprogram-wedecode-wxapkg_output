$gwx1_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_16 || [];
function gz$gwx1_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'dealer-main'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'header__box'])
Z([[6],[[7],[3,'seriesTabs']],[3,'length']])
Z([3,'tab__list'])
Z([3,'tabChange'])
Z([[7],[3,'current']])
Z([[7],[3,'seriesTabs']])
Z([3,'series'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'dealerList']],[3,'length']],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]]],[[7],[3,'pageloading']]])
Z([3,'dealer-title'])
Z([a,[3,'您最多可咨询'],[[2,'?:'],[[6],[[7],[3,'seriesTabs']],[3,'length']],[1,1],[1,5]],[3,'家经销商']])
Z([[2,'&&'],[[7],[3,'isOffsite']],[[6],[[7],[3,'dealerList']],[3,'length']]])
Z([3,'dealer-tips'])
Z([3,''])
Z([3,'warn__icon'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/inquiry/jxs_icon_warn.png'])
Z([3,' 当前城市暂无经销商报价，已为您展示周边城市 '])
Z([[7],[3,'sortShow']])
Z([3,'nav__box'])
Z([3,'navClick'])
Z([a,[3,'nav__box_item '],[[2,'?:'],[[2,'=='],[[7],[3,'selNavIndex']],[1,0]],[1,'active'],[1,'']]])
Z([3,'0'])
Z([3,'默认推荐'])
Z(z[23])
Z([a,z[24][1],[[2,'?:'],[[2,'=='],[[7],[3,'selNavIndex']],[1,1]],[1,'active'],[1,'']]])
Z([3,'1'])
Z([3,'服务最好'])
Z(z[23])
Z([a,z[24][1],[[2,'?:'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[1,'active'],[1,'']]])
Z([3,'2'])
Z([3,'距离最近'])
Z([[6],[[7],[3,'dealerList']],[3,'length']])
Z([[7],[3,'dealerList']])
Z([3,'index'])
Z([3,'selectDealerTap'])
Z([[7],[3,'index']])
Z([[7],[3,'from']])
Z([[7],[3,'item']])
Z([3,'dealer-submitbox'])
Z([3,'selectResult'])
Z([3,'dealer-submit'])
Z([a,[3,'确认选择('],[[7],[3,'currentDealerNum']],[3,')']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'dealerList']],[3,'length']]],[[7],[3,'pageloading']]])
Z([3,'margin-top:400rpx'])
Z([[7],[3,'pageloading']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]],[[2,'!'],[[7],[3,'pageloading']]]])
Z([3,'location-error'])
Z([3,'location-error-img'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/car/location-error.png'])
Z([3,'location-error-title'])
Z([3,'定位失败'])
Z([3,'location-error-text'])
Z([3,'为展示附近经销商，需开启位置权限'])
Z([3,'locationBtnClick'])
Z([3,'location-error-btn'])
Z([3,'去开启'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[2,'&&'],[[2,'=='],[[7],[3,'selNavIndex']],[1,2]],[[2,'!'],[[7],[3,'isLocation']]]]],[[2,'!'],[[6],[[7],[3,'dealerList']],[3,'length']]]],[[2,'!'],[[7],[3,'pageloading']]]])
Z([3,'暂无结果，换个条件试试'])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_16=true;
var x=['./publicPackage/pages/selectDealer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_16_1()
var oJM=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,oJM)
var cKM=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var ePM=_n('view')
_rz(z,ePM,'class',5,e,s,gg)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,6,e,s,gg)){bQM.wxVkey=1
var fUM=_n('view')
_rz(z,fUM,'class',7,e,s,gg)
var cVM=_mz(z,'tabs',['bind:change',8,'current',1,'items',2,'tabName',3],[],e,s,gg)
_(fUM,cVM)
_(bQM,fUM)
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,12,e,s,gg)){oRM.wxVkey=1
var hWM=_n('view')
_rz(z,hWM,'class',13,e,s,gg)
var oXM=_oz(z,14,e,s,gg)
_(hWM,oXM)
_(oRM,hWM)
}
var xSM=_v()
_(ePM,xSM)
if(_oz(z,15,e,s,gg)){xSM.wxVkey=1
var cYM=_n('view')
_rz(z,cYM,'class',16,e,s,gg)
var oZM=_mz(z,'image',['alt',17,'class',1,'src',2],[],e,s,gg)
_(cYM,oZM)
var l1M=_oz(z,20,e,s,gg)
_(cYM,l1M)
_(xSM,cYM)
}
var oTM=_v()
_(ePM,oTM)
if(_oz(z,21,e,s,gg)){oTM.wxVkey=1
var a2M=_n('view')
_rz(z,a2M,'class',22,e,s,gg)
var t3M=_mz(z,'view',['bindtap',23,'class',1,'data-index',2],[],e,s,gg)
var e4M=_oz(z,26,e,s,gg)
_(t3M,e4M)
_(a2M,t3M)
var b5M=_mz(z,'view',['bindtap',27,'class',1,'data-index',2],[],e,s,gg)
var o6M=_oz(z,30,e,s,gg)
_(b5M,o6M)
_(a2M,b5M)
var x7M=_mz(z,'view',['bindtap',31,'class',1,'data-index',2],[],e,s,gg)
var o8M=_oz(z,34,e,s,gg)
_(x7M,o8M)
_(a2M,x7M)
_(oTM,a2M)
}
bQM.wxXCkey=1
bQM.wxXCkey=3
oRM.wxXCkey=1
xSM.wxXCkey=1
oTM.wxXCkey=1
_(cKM,ePM)
var oLM=_v()
_(cKM,oLM)
if(_oz(z,35,e,s,gg)){oLM.wxVkey=1
var f9M=_v()
_(oLM,f9M)
var c0M=function(oBN,hAN,cCN,gg){
var lEN=_mz(z,'dealer',['bindtap',38,'data-index',1,'from',2,'itemdata',3],[],oBN,hAN,gg)
_(cCN,lEN)
return cCN
}
f9M.wxXCkey=4
_2z(z,36,c0M,e,s,gg,f9M,'item','index','index')
var aFN=_n('view')
_rz(z,aFN,'class',42,e,s,gg)
var tGN=_mz(z,'view',['bindtap',43,'class',1],[],e,s,gg)
var eHN=_oz(z,45,e,s,gg)
_(tGN,eHN)
_(aFN,tGN)
_(oLM,aFN)
}
var lMM=_v()
_(cKM,lMM)
if(_oz(z,46,e,s,gg)){lMM.wxVkey=1
var bIN=_n('view')
_rz(z,bIN,'style',47,e,s,gg)
var oJN=_n('page-loading')
_rz(z,oJN,'networkAwait',48,e,s,gg)
_(bIN,oJN)
_(lMM,bIN)
}
var aNM=_v()
_(cKM,aNM)
if(_oz(z,49,e,s,gg)){aNM.wxVkey=1
var xKN=_n('view')
_rz(z,xKN,'class',50,e,s,gg)
var oLN=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(xKN,oLN)
var fMN=_n('view')
_rz(z,fMN,'class',53,e,s,gg)
var cNN=_oz(z,54,e,s,gg)
_(fMN,cNN)
_(xKN,fMN)
var hON=_n('view')
_rz(z,hON,'class',55,e,s,gg)
var oPN=_oz(z,56,e,s,gg)
_(hON,oPN)
_(xKN,hON)
var cQN=_mz(z,'view',['bindtap',57,'class',1],[],e,s,gg)
var oRN=_oz(z,59,e,s,gg)
_(cQN,oRN)
_(xKN,cQN)
_(aNM,xKN)
}
var tOM=_v()
_(cKM,tOM)
if(_oz(z,60,e,s,gg)){tOM.wxVkey=1
var lSN=_n('list-nodata')
_rz(z,lSN,'text',61,e,s,gg)
_(tOM,lSN)
}
oLM.wxXCkey=1
oLM.wxXCkey=3
lMM.wxXCkey=1
lMM.wxXCkey=3
aNM.wxXCkey=1
tOM.wxXCkey=1
tOM.wxXCkey=3
_(r,cKM)
var aTN=_mz(z,'app-privacy-setting',['bind:agree',62,'id',1],[],e,s,gg)
_(r,aTN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectDealer/index.wxml'] = [$gwx1_XC_16, './publicPackage/pages/selectDealer/index.wxml'];else __wxAppCode__['publicPackage/pages/selectDealer/index.wxml'] = $gwx1_XC_16( './publicPackage/pages/selectDealer/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['publicPackage/pages/selectDealer/index.wxss'] = setCssToHead(["body{background-color:#fff}\n.",[1],"header__box{background:#fff;position:-webkit-sticky;position:sticky;top:0;z-index:2}\n.",[1],"tab__list{padding:",[0,0]," 0}\n.",[1],"dealer-title{background:linear-gradient(90deg,#f8f9fc,rgba(248,249,252,0));color:#666d7f;font-size:",[0,24],";padding:",[0,18]," ",[0,32],"}\n.",[1],"dealer-main{box-sizing:border-box;padding:0 ",[0,0]," ",[0,166],"}\n.",[1],"dealer-submitbox{background-color:#fff;border:",[0,1]," solid #e6ebf5;bottom:0;box-sizing:border-box;height:",[0,166],";left:0;padding:",[0,12]," ",[0,30],";position:fixed;width:100vw;z-index:1}\n.",[1],"dealer-submit{background:linear-gradient(270deg,#08f,#09f);border-radius:",[0,4],";color:#fff;font-size:",[0,32],";height:",[0,96],";line-height:",[0,96],";text-align:center;width:100%}\n.",[1],"dealer-tips{-webkit-align-items:center;align-items:center;background:#e5f3ff;color:#08f;display:-webkit-flex;display:flex;font-size:",[0,24],";padding:",[0,22]," ",[0,32],"}\n.",[1],"warn__icon{height:",[0,32],";margin-right:",[0,8],";width:",[0,32],"}\n.",[1],"nav__box{box-sizing:border-box;height:",[0,80],";padding-bottom:",[0,10],";padding-left:",[0,32],"}\n.",[1],"nav__box,.",[1],"nav__box_item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"nav__box_item{color:#111e36;font-size:",[0,32],";height:100%;margin-right:",[0,40],"}\n.",[1],"nav__box_item.",[1],"active{background:url(\x22https://z.autoimg.cn/miniprogram_service/wxapp/inquiry/dealer-nav-bg.png\x22) no-repeat;background-position:left ",[0,50],";background-size:",[0,80]," ",[0,12],";font-size:",[0,40],";font-weight:700}\n.",[1],"location-error{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;padding-top:",[0,100],"}\n.",[1],"location-error-img{height:",[0,280],";width:",[0,280],"}\n.",[1],"location-error-title{color:#111e36;font-size:",[0,36],";margin-top:",[0,48],"}\n.",[1],"location-error-text{color:#666d7f;font-size:",[0,28],";margin-top:",[0,22],"}\n.",[1],"location-error-btn{-webkit-align-items:center;align-items:center;background:#e5f3ff;border-radius:4px;color:#111e36;display:-webkit-flex;display:flex;font-size:",[0,28],";font-weight:500;height:",[0,80],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,56],";width:",[0,208],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./publicPackage/pages/selectDealer/index.wxss:1:1)",{path:"./publicPackage/pages/selectDealer/index.wxss"});
}