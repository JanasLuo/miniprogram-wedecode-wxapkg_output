$gwx16_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_62 || [];
function gz$gwx16_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]]])
Z([a,[3,'video-list '],[[2,'?:'],[[7],[3,'isGameProject']],[1,'game-project-video-wrapper'],[1,'']]])
Z([a,[3,'video-list-title '],[[2,'?:'],[[7],[3,'isCategory']],[1,'category'],[1,'']]])
Z([3,'video-list-title-text'])
Z([a,[[2,'||'],[[7],[3,'videoStageName']],[1,'精彩现场']]])
Z([[2,'||'],[[7],[3,'photoNum']],[[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]]])
Z([3,'content'])
Z([3,'goToPhoto'])
Z([3,'count'])
Z([3,'查看更多'])
Z([3,'more-arrow'])
Z([3,'https://obj.pipi.cn/festatic/common/media/1645433210025-arrow-right.png'])
Z([3,'toLower'])
Z([3,'video-list-container'])
Z([3,'0'])
Z([3,'video'])
Z([[7],[3,'formatVideoList']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]])
Z([3,'goToVideo'])
Z([3,'video-item'])
Z([[6],[[7],[3,'video']],[3,'id']])
Z([a,[3,'video-item-image '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'left-border-radius'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,1]]]],[1,'right-border-radius'],[1,'']]])
Z([[6],[[7],[3,'video']],[3,'photoUrl']])
Z([3,'video-item-image-play'])
Z([3,'https://s0.pipi.cn/wxapp/images/show/newDetail/play@3x.png'])
Z([3,'photo'])
Z([[7],[3,'formatPhotoStageList']])
Z(z[17])
Z([[2,'>'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,0]])
Z([3,'goToPreview'])
Z(z[20])
Z(z[17])
Z([a,z[22][1],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'formatVideoList']],[3,'length']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,0]]],[1,'left-border-radius'],[1,'']],z[22][3],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'formatPhotoStageList']],[3,'length']],[1,1]]],[1,'right-border-radius'],[1,'']]])
Z([[6],[[7],[3,'photo']],[3,'photoUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_62=true;
var x=['./pages/show/detail/components/video-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_62_1()
var fCPB=_v()
_(r,fCPB)
if(_oz(z,0,e,s,gg)){fCPB.wxVkey=1
var cDPB=_n('view')
_rz(z,cDPB,'class',1,e,s,gg)
var hEPB=_n('view')
_rz(z,hEPB,'class',2,e,s,gg)
var cGPB=_n('text')
_rz(z,cGPB,'class',3,e,s,gg)
var oHPB=_oz(z,4,e,s,gg)
_(cGPB,oHPB)
_(hEPB,cGPB)
var oFPB=_v()
_(hEPB,oFPB)
if(_oz(z,5,e,s,gg)){oFPB.wxVkey=1
var lIPB=_n('view')
_rz(z,lIPB,'class',6,e,s,gg)
var aJPB=_mz(z,'text',['bindtap',7,'class',1],[],e,s,gg)
var tKPB=_oz(z,9,e,s,gg)
_(aJPB,tKPB)
_(lIPB,aJPB)
var eLPB=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(lIPB,eLPB)
_(oFPB,lIPB)
}
oFPB.wxXCkey=1
_(cDPB,hEPB)
var bMPB=_mz(z,'scroll-view',['scrollX',-1,'bindscrolltolower',12,'class',1,'lowerThreshold',2],[],e,s,gg)
var oNPB=_v()
_(bMPB,oNPB)
var xOPB=function(fQPB,oPPB,cRPB,gg){
var oTPB=_v()
_(cRPB,oTPB)
if(_oz(z,18,fQPB,oPPB,gg)){oTPB.wxVkey=1
var cUPB=_mz(z,'view',['bindtap',19,'class',1,'data-vid',2],[],fQPB,oPPB,gg)
var oVPB=_mz(z,'image',['class',22,'src',1],[],fQPB,oPPB,gg)
var lWPB=_mz(z,'image',['class',24,'src',1],[],fQPB,oPPB,gg)
_(oVPB,lWPB)
_(cUPB,oVPB)
_(oTPB,cUPB)
}
oTPB.wxXCkey=1
return cRPB
}
oNPB.wxXCkey=2
_2z(z,16,xOPB,e,s,gg,oNPB,'video','index','{{index}}')
var aXPB=_v()
_(bMPB,aXPB)
var tYPB=function(b1PB,eZPB,o2PB,gg){
var o4PB=_v()
_(o2PB,o4PB)
if(_oz(z,29,b1PB,eZPB,gg)){o4PB.wxVkey=1
var f5PB=_mz(z,'view',['bindtap',30,'class',1,'data-index',2],[],b1PB,eZPB,gg)
var c6PB=_mz(z,'image',['class',33,'src',1],[],b1PB,eZPB,gg)
_(f5PB,c6PB)
_(o4PB,f5PB)
}
o4PB.wxXCkey=1
return o2PB
}
aXPB.wxXCkey=2
_2z(z,27,tYPB,e,s,gg,aXPB,'photo','index','{{index}}')
_(cDPB,bMPB)
_(fCPB,cDPB)
}
fCPB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/video-list/index.wxml'] = [$gwx16_XC_62, './pages/show/detail/components/video-list/index.wxml'];else __wxAppCode__['pages/show/detail/components/video-list/index.wxml'] = $gwx16_XC_62( './pages/show/detail/components/video-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/detail/components/video-list/index.wxss'] = setCssToHead([".",[1],"game-project-video-wrapper.",[1],"video-list{background:0 0;margin-top:",[0,42],";padding:0}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"video-list-title{color:#fff;font-size:",[0,30],";margin-bottom:",[0,24],";padding:0}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"count{color:#999!important;opacity:1}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"video-item:first-child{margin-left:0}\n.",[1],"game-project-video-wrapper.",[1],"video-list .",[1],"video-item:last-child{margin-right:0}\n.",[1],"video-list{background:#fff;border-bottom:none;border-top:none;box-sizing:border-box;color:#333;padding-bottom:",[0,20],"}\n.",[1],"video-list-title{-webkit-align-items:center;align-items:center;border:0;box-sizing:border-box;clear:both;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"video-list-title.",[1],"category{padding-top:",[0,20],"}\n.",[1],"video-list-title.",[1],"category .",[1],"video-list-title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"video-list-title-text{font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:700}\n.",[1],"video-list-title .",[1],"content{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular}\n.",[1],"video-list-title .",[1],"content .",[1],"count{-webkit-align-items:center;align-items:center;color:#4d5578;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,24],";opacity:.7}\n.",[1],"video-list-title .",[1],"content .",[1],"more-arrow{height:",[0,24],";width:",[0,24],"}\n.",[1],"video-list-container{-webkit-flex:1;flex:1;height:",[0,280],";line-height:",[0,280],";margin:",[0,20]," auto;white-space:nowrap;width:100%}\n.",[1],"video-list-container .",[1],"video-item{box-sizing:border-box;display:inline-block;height:",[0,280],";margin-right:",[0,20],";width:",[0,420],"}\n.",[1],"video-list-container .",[1],"video-item:first-child{margin-left:",[0,30],"}\n.",[1],"video-list-container .",[1],"video-item:last-child{margin-right:",[0,30],"}\n.",[1],"video-list-container .",[1],"video-item-image{height:",[0,280],";position:relative;width:",[0,420],"}\n.",[1],"video-list-container .",[1],"video-item-image-play{bottom:0;height:",[0,68],";left:0;margin:auto;overflow:auto;position:absolute;right:0;top:0;width:",[0,68],"}\n.",[1],"left-border-radius{border-bottom-left-radius:",[0,8],";border-top-left-radius:",[0,8],"}\n.",[1],"right-border-radius{border-bottom-right-radius:",[0,8],";border-top-right-radius:",[0,8],"}\n",],undefined,{path:"./pages/show/detail/components/video-list/index.wxss"});
}