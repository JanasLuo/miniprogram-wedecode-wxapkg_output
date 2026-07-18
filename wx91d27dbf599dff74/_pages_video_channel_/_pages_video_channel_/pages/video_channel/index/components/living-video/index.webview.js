$gwx11_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_12 || [];
function gz$gwx11_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canShowChanelLive']])
Z([3,'handleChannelClick'])
Z([3,'channel-live-wrap'])
Z([[7],[3,'liveInfo']])
Z(z[2])
Z([[6],[[7],[3,'liveInfo']],[3,'feedId']])
Z([[6],[[7],[3,'liveInfo']],[3,'channelId']])
Z([3,'handleClick'])
Z([3,'video-container'])
Z(z[3])
Z([3,'video-content'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[7],[3,'canShowChanelLive']],[1,''],[[6],[[7],[3,'liveInfo']],[3,'headUrl']]],[3,');']])
Z([3,'img-wrap'])
Z([3,'img'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/203066/38/5123/1162/6135d9eeEa915a757/39b8395a4c4abf00.png'])
Z([[2,'!'],[[7],[3,'canShowChanelLive']]])
Z([3,'bottom-tag ellipse'])
Z([a,[[6],[[7],[3,'liveInfo']],[3,'nickname']]])
Z([3,'video-desc ellipse'])
Z([a,[[6],[[7],[3,'liveInfo']],[3,'description']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_12=true;
var x=['./pages/video_channel/index/components/living-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_12_1()
var a4K=_n('view')
var t5K=_v()
_(a4K,t5K)
if(_oz(z,0,e,s,gg)){t5K.wxVkey=1
var e6K=_mz(z,'view',['bindtap',1,'class',1,'data-liveinfo',2],[],e,s,gg)
var b7K=_mz(z,'channel-live',['class',4,'feedId',1,'finderUserName',2],[],e,s,gg)
_(e6K,b7K)
_(t5K,e6K)
}
else{t5K.wxVkey=2
var o8K=_mz(z,'view',['bindtap',7,'class',1,'data-liveinfo',2],[],e,s,gg)
var x9K=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var fAL=_n('view')
_rz(z,fAL,'class',12,e,s,gg)
var cBL=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(fAL,cBL)
_(x9K,fAL)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,15,e,s,gg)){o0K.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',16,e,s,gg)
var oDL=_n('view')
var cEL=_oz(z,17,e,s,gg)
_(oDL,cEL)
_(hCL,oDL)
_(o0K,hCL)
}
o0K.wxXCkey=1
_(o8K,x9K)
var oFL=_n('view')
_rz(z,oFL,'class',18,e,s,gg)
var lGL=_oz(z,19,e,s,gg)
_(oFL,lGL)
_(o8K,oFL)
_(t5K,o8K)
}
t5K.wxXCkey=1
_(r,a4K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/living-video/index.wxml'] = [$gwx11_XC_12, './pages/video_channel/index/components/living-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/living-video/index.wxml'] = $gwx11_XC_12( './pages/video_channel/index/components/living-video/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/living-video/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"video-container{box-sizing:border-box;width:",[0,345],";height:",[0,490],";margin-right:",[0,20],";margin-bottom:",[0,20],";background-size:100% 100%;border-radius:",[0,16],";background-color:#fff;box-shadow:0 0 ",[0,20]," 0 hsla(0,0%,76.9%,.5)}\n.",[1],"video-container,.",[1],"video-container .",[1],"video-content{position:relative;overflow:hidden;background-repeat:no-repeat}\n.",[1],"video-container .",[1],"video-content{width:100%;height:",[0,410],";background-position:50%;background-size:100% auto;border-bottom-right-radius:",[0,16],"}\n.",[1],"video-container .",[1],"video-content .",[1],"live-tag{position:absolute;top:",[0,15],";left:",[0,12],";font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;width:",[0,122],";height:",[0,32],";line-height:",[0,32],";border-radius:",[0,16],";background-color:rgba(0,0,0,.5)}\n.",[1],"video-container .",[1],"video-content .",[1],"live-tag .",[1],"img-wrap{display:inline-block;height:",[0,32],";line-height:",[0,32],";width:",[0,36],";text-align:center;margin-right:",[0,14],";background-color:#fff;border-top-left-radius:",[0,16],";border-bottom-left-radius:",[0,16],";border-bottom-right-radius:",[0,16],"}\n.",[1],"video-container .",[1],"video-content .",[1],"live-tag .",[1],"img{width:",[0,20],";height:",[0,20],"}\n.",[1],"video-container .",[1],"video-content .",[1],"reserve-tag{position:absolute;top:0;left:0;width:",[0,56],";height:",[0,36],";line-height:",[0,36],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/45876/10/17142/1078/6135df1fE05560651/acc98c2668dba529.png)}\n.",[1],"video-container .",[1],"video-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:100%;height:",[0,90],";padding-top:",[0,42],";box-sizing:border-box;background:linear-gradient(180deg,transparent,rgba(0,0,0,.66));padding-left:",[0,20],";font-size:",[0,26],";font-family:PingFangSC;font-weight:600;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"video-container .",[1],"video-content .",[1],"have-seen{margin-bottom:",[0,12],";width:",[0,88],";height:",[0,28],";line-height:",[0,28],";text-align:center;background:rgba(56,56,56,.5);font-size:",[0,18],";font-family:PingFangSC;font-weight:400;border-radius:",[0,14],";opacity:1}\n.",[1],"video-container .",[1],"video-desc{width:100%;height:",[0,80],";box-sizing:border-box;padding:0 ",[0,20],";line-height:",[0,80],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#222;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"channel-live-wrap{width:",[0,345],";height:",[0,459],";margin-right:",[0,20],"}\n",],undefined,{path:"./pages/video_channel/index/components/living-video/index.wxss"});
}