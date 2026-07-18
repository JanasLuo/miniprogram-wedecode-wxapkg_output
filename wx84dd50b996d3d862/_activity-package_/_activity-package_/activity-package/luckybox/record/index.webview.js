$gwx2_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_40 || [];
function gz$gwx2_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'奖品列表'])
Z([3,'capsuleactivity-list'])
Z([[2,'=='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]])
Z([3,'#ffffff'])
Z([3,'http://www2.autoimg.cn/newsdfs/g1/M04/A6/A3/autohomecar__ChcCQ11UtuCAfnyQAAAvT-7nOSI685.png'])
Z([3,'暂无中奖记录'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'capsuleactivity-list-item'])
Z([3,'capsuleactivity-list-text'])
Z([3,'capsuleactivity-list-title'])
Z([a,[[6],[[7],[3,'item']],[3,'prizeName']]])
Z([[6],[[7],[3,'item']],[3,'createdSTime']])
Z([a,[[6],[[7],[3,'item']],[3,'createdSTimeFormat']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'giftType']],[1,1]])
Z([3,'addAddress'])
Z([3,'capsuleactivity-list-button'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([a,[3,' '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'address']],[1,'修改地址'],[1,'填写地址']],[3,' ']])
Z([3,'closeEditAddress'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/popup-close.png'])
Z(z[0])
Z([3,'background: transparent;'])
Z([[2,'&&'],[[7],[3,'isShowEditAddress']],[[7],[3,'lotteryResult']]])
Z([3,'200'])
Z([3,'1'])
Z([[7],[3,'isShowEditAddress']])
Z(z[22])
Z([3,'addressSuccess'])
Z([[6],[[7],[3,'lotteryResult']],[3,'recordId']])
Z([[7],[3,'lotteryResult']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_40=true;
var x=['./activity-package/luckybox/record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_40_1()
var bY7=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,bY7)
var oZ7=_n('view')
_rz(z,oZ7,'class',3,e,s,gg)
var x17=_v()
_(oZ7,x17)
if(_oz(z,4,e,s,gg)){x17.wxVkey=1
var o27=_n('view')
var f37=_mz(z,'list-nodata',['color',5,'logo',1,'text',2],[],e,s,gg)
_(o27,f37)
_(x17,o27)
}
else{x17.wxVkey=2
var c47=_n('view')
var h57=_v()
_(c47,h57)
var o67=function(o87,c77,l97,gg){
var tA8=_n('view')
_rz(z,tA8,'class',10,o87,c77,gg)
var bC8=_n('view')
_rz(z,bC8,'class',11,o87,c77,gg)
var xE8=_n('view')
_rz(z,xE8,'class',12,o87,c77,gg)
var oF8=_oz(z,13,o87,c77,gg)
_(xE8,oF8)
_(bC8,xE8)
var oD8=_v()
_(bC8,oD8)
if(_oz(z,14,o87,c77,gg)){oD8.wxVkey=1
var fG8=_n('text')
var cH8=_oz(z,15,o87,c77,gg)
_(fG8,cH8)
_(oD8,fG8)
}
oD8.wxXCkey=1
_(tA8,bC8)
var eB8=_v()
_(tA8,eB8)
if(_oz(z,16,o87,c77,gg)){eB8.wxVkey=1
var hI8=_mz(z,'view',['bindtap',17,'class',1,'data-index',2,'data-item',3],[],o87,c77,gg)
var oJ8=_oz(z,21,o87,c77,gg)
_(hI8,oJ8)
_(eB8,hI8)
}
eB8.wxXCkey=1
_(l97,tA8)
return l97
}
h57.wxXCkey=2
_2z(z,8,o67,e,s,gg,h57,'item','index','index')
_(x17,c47)
}
x17.wxXCkey=1
x17.wxXCkey=3
_(r,oZ7)
var cK8=_mz(z,'van-popup',['bind:close',22,'closeIcon',1,'closeable',2,'customStyle',3,'show',4,'zIndex',5],[],e,s,gg)
var oL8=_n('pop')
_rz(z,oL8,'title',28,e,s,gg)
var lM8=_v()
_(oL8,lM8)
if(_oz(z,29,e,s,gg)){lM8.wxVkey=1
var aN8=_mz(z,'address',['bind:close',30,'bind:success',1,'recordId',2,'result',3],[],e,s,gg)
_(lM8,aN8)
}
lM8.wxXCkey=1
lM8.wxXCkey=3
_(cK8,oL8)
_(r,cK8)
var tO8=_n('app-privacy-setting')
_rz(z,tO8,'id',34,e,s,gg)
_(r,tO8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/record/index.wxml'] = [$gwx2_XC_40, './activity-package/luckybox/record/index.wxml'];else __wxAppCode__['activity-package/luckybox/record/index.wxml'] = $gwx2_XC_40( './activity-package/luckybox/record/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['activity-package/luckybox/record/index.wxss'] = setCssToHead([".",[1],"van-popup__close-icon,.",[1],"van-popup__close-icon .",[1],"van-icon--image,.",[1],"van-popup__close-icon .",[1],"van-icon__image{height:",[0,60],";width:",[0,60],"}\n.",[1],"van-popup__close-icon{-webkit-transform:translate(",[0,30],",",[0,-30],");transform:translate(",[0,30],",",[0,-30],")}\n.",[1],"capsuleactivity-list{background:#fff linear-gradient(180deg,#4a8aff,rgba(74,138,255,.5));background-size:100% 100%;box-sizing:border-box;min-height:100vh;padding:",[0,30],";width:100%}\n.",[1],"capsuleactivity-list-item{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,20],";display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-bottom:",[0,26],";padding:",[0,30],"}\n.",[1],"capsuleactivity-list-text{color:#8b8b8b;-webkit-flex:1;flex:1;font-size:",[0,28],";margin-right:",[0,30],"}\n.",[1],"capsuleactivity-list-title{color:#4673f5;font-size:",[0,36],";font-weight:600;margin-bottom:",[0,10],"}\n.",[1],"capsuleactivity-list-button{-webkit-align-items:center;align-items:center;background-color:#4694f5;border-radius:",[0,8],";color:#fff;display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,26],";height:",[0,50],";-webkit-justify-content:center;justify-content:center;width:",[0,168],"}\n.",[1],"capsuleactivity-list-noprize{color:#fff;font-size:",[0,40],";font-weight:600;margin-left:",[0,30],"}\n",],undefined,{path:"./activity-package/luckybox/record/index.wxss"});
}