$gwx71_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_43 || [];
function gz$gwx71_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickBackdrop'])
Z([3,'ui-modal-backdrop'])
Z([3,'preventTapBubble'])
Z([a,[3,'ui-modal '],[[2,'?:'],[[7],[3,'moveup']],[1,'moveup'],[1,'']]])
Z([3,'ui-modal-content'])
Z([3,'ui-modal-message'])
Z([a,[3,' '],[[2,'||'],[[7],[3,'message']],[1,'外卖送餐需要您的地理位置']],[3,' ']])
Z([3,'ui-modal-controls'])
Z([3,'onClickCancel'])
Z([3,'ui-modal-cancel'])
Z([a,z[6][1],[[2,'||'],[[7],[3,'textCancel']],[1,'取消']],z[6][1]])
Z([[2,'!'],[[7],[3,'useButton']]])
Z([3,'onClickOk'])
Z([3,'ui-modal-confirm ui-modal-confirm-border'])
Z([a,z[6][1],[[2,'||'],[[7],[3,'textOk']],[1,'去开启']],z[6][1]])
Z([3,'openSettingSuccCb'])
Z(z[15])
Z(z[12])
Z(z[13])
Z([[7],[3,'openType']])
Z([a,z[6][1],z[14][2],z[6][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_43=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_43_1()
var tWDB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eXDB=_mz(z,'view',['catchtap',2,'class',1],[],e,s,gg)
var bYDB=_n('view')
_rz(z,bYDB,'class',4,e,s,gg)
var oZDB=_n('view')
_rz(z,oZDB,'class',5,e,s,gg)
var x1DB=_oz(z,6,e,s,gg)
_(oZDB,x1DB)
_(bYDB,oZDB)
_(eXDB,bYDB)
var o2DB=_n('view')
_rz(z,o2DB,'class',7,e,s,gg)
var c4DB=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var h5DB=_oz(z,10,e,s,gg)
_(c4DB,h5DB)
_(o2DB,c4DB)
var f3DB=_v()
_(o2DB,f3DB)
if(_oz(z,11,e,s,gg)){f3DB.wxVkey=1
var o6DB=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var c7DB=_oz(z,14,e,s,gg)
_(o6DB,c7DB)
_(f3DB,o6DB)
}
else{f3DB.wxVkey=2
var o8DB=_mz(z,'button',['bindgetuserinfo',15,'bindopensetting',1,'bindtap',2,'class',3,'openType',4],[],e,s,gg)
var l9DB=_oz(z,20,e,s,gg)
_(o8DB,l9DB)
_(f3DB,o8DB)
}
f3DB.wxXCkey=1
_(eXDB,o2DB)
_(tWDB,eXDB)
_(r,tWDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxml'] = [$gwx71_XC_43, './waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxml'] = $gwx71_XC_43( './waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxss'] = setCssToHead([".",[1],"ui-modal-backdrop{align-items:center;background:rgba(0,0,0,.3);display:flex;flex-flow:column nowrap;height:100%;justify-content:center;left:0;position:fixed;top:0;width:100%;word-break:break-all;z-index:10000}\n.",[1],"ui-modal{background:#fff;border-radius:",[0,16],";color:#666;font-size:",[0,28],";position:relative;width:",[0,560],";z-index:1}\n.",[1],"ui-modal-content{color:#333;padding:",[0,60]," ",[0,40],"}\n.",[1],"ui-modal-message,.",[1],"ui-modal-title{display:flex;justify-content:center}\n.",[1],"ui-modal-controls{border-top:",[0,1]," solid #e4e4e4;display:flex;flex-flow:row nowrap;font-size:",[0,32],"}\n.",[1],"ui-modal-cancel,.",[1],"ui-modal-confirm{align-items:center;display:flex;flex:1;font-family:PingFangSC-Regular;height:",[0,90],";justify-content:center}\n.",[1],"ui-modal-confirm{background-color:#fff;border-bottom-left-radius:0;border-bottom-right-radius:",[0,16],";border-top-left-radius:0;color:#ffb000;font-family:PingFangSC-Medium;font-size:",[0,32],";padding:0}\n.",[1],"ui-modal-confirm::after{border:none}\n.",[1],"ui-modal-confirm-border{border-left:",[0,1]," solid #e4e4e4}\n.",[1],"moveup{transform:translateY(-100px)}\n",],undefined,{path:"./waimai-mt-sub-6/sub_address/address/pages/locSelect/components/wx-open-setting/wx-open-setting.wxss"});
}