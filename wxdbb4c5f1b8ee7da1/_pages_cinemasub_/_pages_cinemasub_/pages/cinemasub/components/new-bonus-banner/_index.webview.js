$gwx28_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx28_XC_5 || [];
function gz$gwx28_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isBannerShow']])
Z([[7],[3,'animation']])
Z([3,'new-bonus-banner'])
Z([a,[3,'background-color: '],[[7],[3,'bgColor']]])
Z([3,'banner-bg'])
Z([3,'banner-left'])
Z([3,'star-img'])
Z([[7],[3,'starImg']])
Z([3,'banner-content'])
Z([a,[3,'title '],[[2,'?:'],[[2,'&&'],[[7],[3,'hasBonus']],[[7],[3,'bonusStatus']]],[1,'used'],[1,'unused']]])
Z([[7],[3,'title']])
Z([[7],[3,'displaySecondTitle']])
Z([3,'second-title'])
Z([[7],[3,'secondTitle']])
Z([3,'banner-right'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'hasBonus']],[[2,'!'],[[7],[3,'bonusStatus']]]],[[2,'!'],[[7],[3,'timeover']]]])
Z([3,'right-block'])
Z([3,'block-countdown'])
Z([3,'countdown'])
Z([3,'timeout'])
Z([3,'banner-time'])
Z([[7],[3,'bonusEndTime']])
Z([3,'countdown-after'])
Z([3,'后将失效'])
Z([[7],[3,'timeover']])
Z(z[16])
Z([3,'block-text invalid'])
Z([3,'已失效'])
Z([[2,'&&'],[[7],[3,'hasBonus']],[[7],[3,'bonusStatus']]])
Z(z[16])
Z(z[26])
Z([3,'已使用'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasBonus']]],[[7],[3,'hasActivity']]],[[2,'!'],[[7],[3,'isLogin']]]],[[2,'==='],[[6],[[7],[3,'activityInfo']],[3,'activityStatus']],[1,2]]])
Z(z[16])
Z([3,'goToLogin'])
Z([3,'block-login'])
Z([3,'登录'])
Z([3,'bg-shadow'])
})(__WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx28_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx28_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx28_XC_5=true;
var x=['./pages/cinemasub/components/new-bonus-banner/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx28_XC_5_1()
var f1N=_v()
_(r,f1N)
if(_oz(z,0,e,s,gg)){f1N.wxVkey=1
var c2N=_mz(z,'view',['animation',1,'class',1,'style',2],[],e,s,gg)
var h3N=_n('view')
_rz(z,h3N,'class',4,e,s,gg)
var o4N=_n('view')
_rz(z,o4N,'class',5,e,s,gg)
var c5N=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(o4N,c5N)
var o6N=_n('view')
_rz(z,o6N,'class',8,e,s,gg)
var l7N=_n('view')
_rz(z,l7N,'class',9,e,s,gg)
var t9N=_n('rich-text')
_rz(z,t9N,'nodes',10,e,s,gg)
_(l7N,t9N)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,11,e,s,gg)){a8N.wxVkey=1
var e0N=_n('view')
_rz(z,e0N,'class',12,e,s,gg)
var bAO=_n('rich-text')
_rz(z,bAO,'nodes',13,e,s,gg)
_(e0N,bAO)
_(a8N,e0N)
}
a8N.wxXCkey=1
_(o6N,l7N)
_(o4N,o6N)
_(h3N,o4N)
var oBO=_n('view')
_rz(z,oBO,'class',14,e,s,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,15,e,s,gg)){xCO.wxVkey=1
var hGO=_n('view')
_rz(z,hGO,'class',16,e,s,gg)
var oHO=_n('view')
_rz(z,oHO,'class',17,e,s,gg)
var cIO=_n('view')
_rz(z,cIO,'class',18,e,s,gg)
var oJO=_mz(z,'count-down',['bind:callback',19,'customClass',1,'params',2],[],e,s,gg)
_(cIO,oJO)
_(oHO,cIO)
var lKO=_n('text')
_rz(z,lKO,'class',22,e,s,gg)
var aLO=_oz(z,23,e,s,gg)
_(lKO,aLO)
_(oHO,lKO)
_(hGO,oHO)
_(xCO,hGO)
}
var oDO=_v()
_(oBO,oDO)
if(_oz(z,24,e,s,gg)){oDO.wxVkey=1
var tMO=_n('view')
_rz(z,tMO,'class',25,e,s,gg)
var eNO=_n('text')
_rz(z,eNO,'class',26,e,s,gg)
var bOO=_oz(z,27,e,s,gg)
_(eNO,bOO)
_(tMO,eNO)
_(oDO,tMO)
}
var fEO=_v()
_(oBO,fEO)
if(_oz(z,28,e,s,gg)){fEO.wxVkey=1
var oPO=_n('view')
_rz(z,oPO,'class',29,e,s,gg)
var xQO=_n('text')
_rz(z,xQO,'class',30,e,s,gg)
var oRO=_oz(z,31,e,s,gg)
_(xQO,oRO)
_(oPO,xQO)
_(fEO,oPO)
}
var cFO=_v()
_(oBO,cFO)
if(_oz(z,32,e,s,gg)){cFO.wxVkey=1
var fSO=_n('view')
_rz(z,fSO,'class',33,e,s,gg)
var cTO=_mz(z,'view',['catchtap',34,'class',1],[],e,s,gg)
var hUO=_oz(z,36,e,s,gg)
_(cTO,hUO)
_(fSO,cTO)
_(cFO,fSO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
oDO.wxXCkey=1
fEO.wxXCkey=1
cFO.wxXCkey=1
_(h3N,oBO)
_(c2N,h3N)
var oVO=_n('view')
_rz(z,oVO,'class',37,e,s,gg)
_(c2N,oVO)
_(f1N,c2N)
}
f1N.wxXCkey=1
f1N.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx28_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx28_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cinemasub/components/new-bonus-banner/_index.wxml'] = [$gwx28_XC_5, './pages/cinemasub/components/new-bonus-banner/_index.wxml'];else __wxAppCode__['pages/cinemasub/components/new-bonus-banner/_index.wxml'] = $gwx28_XC_5( './pages/cinemasub/components/new-bonus-banner/_index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/cinemasub/components/new-bonus-banner/_index.wxss'] = setCssToHead([".",[1],"new-bonus-banner{background:#fff;box-sizing:border-box;color:#fff;font-family:PingFangSC-Regular;height:0;overflow:hidden;padding:",[0,18]," ",[0,30],";position:relative}\n.",[1],"new-bonus-banner .",[1],"bg-shadow{background:url(https://obj.pipi.cn/festatic/common/media/1679281232182-bonus_shadow.png)no-repeat;background-size:100% 100%;bottom:",[0,4],";height:",[0,18],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,602],"}\n.",[1],"new-bonus-banner .",[1],"banner-bg{background:url(https://obj.pipi.cn/festatic/common/media/1679281229677-bg_bonus.png)no-repeat;background-size:100% 100%;-webkit-flex-wrap:nowrap;flex-wrap:nowrap;height:",[0,144],";padding:",[0,8],";position:relative;width:",[0,690],"}\n.",[1],"new-bonus-banner .",[1],"banner-bg,.",[1],"new-bonus-banner .",[1],"banner-left{box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"new-bonus-banner .",[1],"banner-left{-webkit-align-items:center;align-items:center;height:100%;padding:",[0,10]," ",[0,20]," ",[0,10]," ",[0,24],";width:",[0,558],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"star-img{border-radius:50%;height:",[0,72],";width:",[0,72],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"banner-content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:100%;max-width:",[0,422],";padding-left:",[0,20],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"banner-content .",[1],"title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;width:",[0,422],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"banner-content .",[1],"title .",[1],"light{word-wrap:break-word;color:#f03d37;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600;word-break:break-all}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"banner-content .",[1],"title .",[1],"second-title{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,30],";margin-top:",[0,4],";max-height:",[0,58],";overflow:hidden;width:",[0,422],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"used .",[1],"main-title{word-wrap:break-word;display:block;line-height:",[0,36],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,422],";word-break:break-all}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"used .",[1],"main-title .",[1],"light{max-width:",[0,422],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"used .",[1],"second-title{margin-top:",[0,4],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"used .",[1],"second-title .",[1],"eill{-webkit-box-orient:vertical;line-height:",[0,30],";max-height:",[0,60],";overflow:hidden;width:",[0,422],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"used .",[1],"second-title .",[1],"eill,.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"used .",[1],"second-title .",[1],"light{-webkit-line-clamp:2;word-wrap:break-word;display:-webkit-box;text-overflow:ellipsis;word-break:break-all}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"unused .",[1],"main-title{-webkit-line-clamp:2;-webkit-box-orient:vertical;word-wrap:normal;display:-webkit-box;line-height:",[0,36],";max-height:",[0,70],";overflow:hidden;text-overflow:ellipsis;width:",[0,422],";word-break:break-all}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"unused .",[1],"second-title{margin-top:",[0,4],"}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"unused .",[1],"second-title .",[1],"eill{word-wrap:break-word;line-height:",[0,30],";max-height:",[0,58],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,422],";word-break:break-all}\n.",[1],"new-bonus-banner .",[1],"banner-left .",[1],"unused .",[1],"second-title .",[1],"light{max-width:",[0,422],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"new-bonus-banner .",[1],"banner-right{display:-webkit-flex;display:flex;-webkit-flex-direction:row-reverse;flex-direction:row-reverse;height:100%;width:",[0,116],"}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block{-webkit-align-items:center;align-items:center;background-image:linear-gradient(90deg,#ff4f59,#ff404c);border-radius:",[0,14],";display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;text-align:center;width:",[0,116],"}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"invalid{opacity:.7}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"block-login{font-size:",[0,30],"}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"block-login,.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"block-text{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-family:PingFangSC-Medium;font-weight:500;height:100%;-webkit-justify-content:center;justify-content:center;letter-spacing:0;width:100%}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"block-text{font-size:",[0,26],"}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"block-countdown .",[1],"countdown{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,10],"}\n.",[1],"new-bonus-banner .",[1],"banner-right .",[1],"right-block .",[1],"block-countdown .",[1],"countdown-after{font-size:",[0,22],";font-weight:400;line-height:",[0,32],"}\n.",[1],"new-bonus-banner .",[1],"banner-time{font-size:",[0,20],"}\n.",[1],"new-bonus-banner .",[1],"banner-time .",[1],"colon{color:#fff}\n",],undefined,{path:"./pages/cinemasub/components/new-bonus-banner/_index.wxss"});
}