var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-search/pages/search/components/result/area-drawer/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-search/pages/search/components/result/choice-drawer/index.json'] = {"component":true,"usingComponents":{}};
		__wxAppCode__['sub-package-search/pages/search/components/result/filter-drawer/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-search/pages/search/components/result/filter-panel-drawer/index.json'] = {"component":true,"usingComponents":{"drawer":"../../../../../../components/drawer/index"}};
		__wxAppCode__['sub-package-search/pages/search/components/result/index.json'] = {"component":true,"usingComponents":{"mp-sticky":"../../../../npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index","fish-image":"../../../../../components/fish-image/index","choice-drawer":"./choice-drawer/index","area-drawer":"./area-drawer/index","filter-panel-drawer":"./filter-panel-drawer/index","filter-drawer":"./filter-drawer/index","flowview":"../../../../../components/flowview/index","t-popup":"../../../../../npm_components/_tdesign-miniprogram@1.3.1@tdesign-miniprogram/miniprogram_dist/popup/popup","appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-search/pages/search/components/search/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index","drawer":"../../../../../components/drawer/index","fish-image":"../../../../../components/fish-image/index"}};
		__wxAppCode__['sub-package-search/pages/search/components/suggest/index.json'] = {"component":true,"usingComponents":{"appear":"../../../../../components/appear/index"}};
		__wxAppCode__['sub-package-search/pages/search/index.json'] = {"usingComponents":{"navbar":"../../../components/navbar/index","result":"./components/result/index","search":"./components/search/index","suggest":"./components/suggest/index"},"backgroundColor":"#fff"};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={"p_./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml']={};
f_['./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml']['computed'] =f_['./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxs'] || nv_require("p_./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxs");
f_['./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml']['computed']();

f_['./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxs'] = nv_require("p_./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxs");
function np_0(){var nv_module={nv_exports:{}};"use strict";function nv_wrapStyle(nv_data){if (nv_data.nv_fixed){return('top: ' + nv_data.nv_offsetTop + 'px;')};return('')};function nv_containerStyle(nv_data){if (nv_data.nv_fixed){return('height: ' + nv_data.nv_height + 'px; z-index: ' + nv_data.nv_zIndex + ';')};return('')};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-search/mor.c.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[6019],{kLiV:function(r,t,e){e.d(t,{Z:function(){return n},t:function(){return u}});var u=function(r){try{var t=r||{},e=t.bucketId,u=t.cardList,n=t.trackParams,c=(u[0]||{}).cardData||{},a=c.hotwords;return{bucketId:e,keywords:c.keywords,hotwords:a,dataTrackParams:n,cardItemTrackParams:u[0].trackParams}}catch(r){}},n=function(r,t){if(0===r.length)return[];try{return r.map((function(r){var e=r||{},u=e.bucketNum,n=e.preTitleIcon,c=e.rn,a=e.suggest,s="string"==typeof a?a.split(t):[];if(1===s.length)return{preTitleIcon:n,bucketNum:u,suggest:a,rn:c,preQuery:s[0]||"",query:"",postQuery:""};var o=s.slice(1).join(t);return{preTitleIcon:n,bucketNum:u,suggest:a,rn:c,preQuery:s[0]||"",query:t,postQuery:o||""}}))}catch(r){}}}}]);
},{isPage:false,isComponent:false,currentFile:'sub-package-search/mor.c.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-package-search/mor.i.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("./mor.c.js");
},{isPage:false,isComponent:false,currentFile:'sub-package-search/mor.i.js'});$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_n('slot')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml'] = [$gwx0_XC_0, './sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml'];else __wxAppCode__['sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml'] = $gwx0_XC_0( './sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.wxml' );
	;__wxRoute = "sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.js";define("sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/typeof");require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[626],{pKHh:function(t){t.exports=function(t){var n={};function r(e){if(n[e])return n[e].exports;var i=n[e]={i:e,l:!1,exports:{}};return t[e].call(i.exports,i,i.exports,r),i.l=!0,i.exports}return r.m=t,r.c=n,r.d=function(e,t,n){r.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},r.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.t=function(t,n){if(1&n&&(t=r(t)),8&n)return t;if(4&n&&"object"==e(t)&&t&&t.__esModule)return t;var i=Object.create(null);if(r.r(i),Object.defineProperty(i,"default",{enumerable:!0,value:t}),2&n&&"string"!=typeof t)for(var o in t)r.d(i,o,function(e){return t[e]}.bind(null,o));return i},r.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return r.d(t,"a",t),t},r.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},r.p="",r(r.s=9)}({10:function(e,t,n){e.exports=Behavior({methods:{getRect:function(e){var t=this;return new Promise((function(n,r){t.createSelectorQuery().select(e).boundingClientRect((function(t){t?n(t):r(new Error("can not find selector: "+e))})).exec()}))},getAllRects:function(e){var t=this;return new Promise((function(n,r){t.createSelectorQuery().selectAll(e).boundingClientRect((function(t){t&&t.lenght>0?n(t):r(new Error("can not find selector: "+e))})).exec()}))}}})},9:function(e,t,n){var r=n(10),i=".weui-sticky";Component({options:{addGlobalClass:!0,pureDataPattern:/^_/,multipleSlots:!0},behaviors:[r],properties:{offsetTop:{type:Number,value:0},zIndex:{type:Number,value:99},disabled:{type:Boolean,value:!1},container:{type:null}},data:{fixed:!1,height:0,_attached:!1,_containerHeight:0},observers:{disabled:function(e){this.data._attached&&(e?this.disconnectObserver():this.initObserver())},container:function(e){"function"==typeof e&&this.data.height&&this.observerContainer()},offsetTop:function(e){"number"==typeof e&&this.data._attached&&this.initObserver()}},lifetimes:{attached:function(){this.data._attached=!0,this.data.disabled||this.initObserver()},detached:function(){this.data._attached=!1,this.disconnectObserver()}},methods:{getContainerRect:function(){var e=this.data.container();return new Promise((function(t){return e.boundingClientRect(t).exec()}))},initObserver:function(){var e=this;this.disconnectObserver(),this.getRect(i).then((function(t){e.setData({height:t.height}),e.observerContent(),e.observerContainer()}))},disconnectObserver:function(e){if(e){var t=this[e];t&&t.disconnect()}else this.contentObserver&&this.contentObserver.disconnect(),this.containerObserver&&this.containerObserver.disconnect()},observerContent:function(){var e=this,t=this.data.offsetTop;this.disconnectObserver("contentObserver");var n=this.createIntersectionObserver({thresholds:[1],initialRatio:1});n.relativeToViewport({top:-t}),n.observe(i,(function(t){e.data.disabled||e.setFixed(t.boundingClientRect.top)})),this.contentObserver=n},observerContainer:function(){var e=this,t=this.data,n=t.container,r=t.height,o=t.offsetTop;"function"==typeof n&&(this.disconnectObserver("containerObserver"),this.getContainerRect().then((function(t){e.getRect(i).then((function(n){var s=n.top,a=t.top,c=t.height,u=s-a,d=e.createIntersectionObserver({thresholds:[1],initialRatio:1});d.relativeToViewport({top:c-r-o-u}),d.observe(i,(function(t){e.data.disabled||e.setFixed(t.boundingClientRect.top)})),e.data._relativeTop=u,e.data._containerHeight=c,e.containerObserver=d}))})))},setFixed:function(e){var t=this.data,n=t.height,r=t._containerHeight,i=t._relativeTop,o=t.offsetTop,s=r&&n?e>=n+o+i-r&&e<o:e<o;this.triggerEvent("scroll",{scrollTop:e,isFixed:s}),this.setData({fixed:s})}}})}})}},function(e){e(e.s="pKHh")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.js'});require("sub-package-search/npm_components/_@miniprogram-component-plus_sticky@1.0.1@@miniprogram-component-plus/sticky/miniprogram_dist/index.js");$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'area-select-wrap'])
Z([3,'areaLevel2Idx'])
Z([3,'areaLevel2Item'])
Z([[7],[3,'areaLevel2Data']])
Z(z[1])
Z([3,'areaLevelItemClick'])
Z([3,'level2-item'])
Z([3,'2'])
Z([[7],[3,'areaLevel2Item']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'areaLevel2Item']],[3,'hasChild']]],[[2,'==='],[[7],[3,'checkedLevel2ItemId']],[[6],[[7],[3,'areaLevel2Item']],[3,'id']]]])
Z([3,'areaLevel3Idx'])
Z([3,'areaLevel3Item'])
Z([[7],[3,'areaLevel3Data']])
Z(z[10])
Z(z[5])
Z([3,'level3-item'])
Z([3,'3'])
Z([[7],[3,'areaLevel3Item']])
Z([[2,'==='],[[7],[3,'checkedLevel3ItemId']],[[6],[[7],[3,'areaLevel3Item']],[3,'id']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./sub-package-search/pages/search/components/result/area-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=function(oH,hG,cI,gg){
var lK=_mz(z,'view',['bind:tap',5,'class',1,'data-arealevel',2,'data-item',3],[],oH,hG,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,9,oH,hG,gg)){aL.wxVkey=1
}
aL.wxXCkey=1
_(cI,lK)
return cI
}
fE.wxXCkey=2
_2z(z,3,cF,e,s,gg,fE,'areaLevel2Item','areaLevel2Idx','areaLevel2Idx')
var tM=_v()
_(oD,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'view',['bind:tap',14,'class',1,'data-arealevel',2,'data-item',3],[],oP,bO,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,18,oP,bO,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,12,eN,e,s,gg,tM,'areaLevel3Item','areaLevel3Idx','areaLevel3Idx')
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/result/area-drawer/index.wxml'] = [$gwx0_XC_1, './sub-package-search/pages/search/components/result/area-drawer/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/result/area-drawer/index.wxml'] = $gwx0_XC_1( './sub-package-search/pages/search/components/result/area-drawer/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/result/area-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/result/area-drawer/index.js";define("sub-package-search/pages/search/components/result/area-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2970],{gKEK:function(e,t,a){var i=a("BDsD"),r=a("3+UJ");Component({properties:{areaLevel1Data:{type:Array,value:[]},areaSortIdx:{type:Number},gps:{type:String,value:""},userPosition:{type:Object,value:{}},filterGoodsNumber:{type:Number,value:0},inDataCountRequest:{type:Boolean,value:!1},setQuickArea:{type:Boolean,value:!1},userInfo:{type:Object,value:{}},searchBucketId:{type:String,value:""},searchFrom:{type:String,value:""},searchReqFromActivatePagePart:{type:String,value:""},query:{type:String,value:""}},data:{distanceSelectItems:[{text:"1km",value:"1000"},{text:"5km",value:"5000"},{text:"10km",value:"10000"},{text:"15km",value:"15000"},{text:"50km",value:"50000"}],distanceCheckedIdx:null,areaLevel2Data:[{hasChild:!1,id:-1,na:"全国",pinyinAbb:""}],areaLevel3Data:[],checkedLevel1ItemId:-1,checkedLevel2ItemId:-1,checkedLevel3ItemId:null,divisionId:null,currentDivision:"",currentProvince:"",currentArea:"",currentGPS:"",area2PositionHeight:0,goodsNumberStr:"确认",positioning:!1},observers:{gps:function(e){this.setData({currentGPS:e}),this.fetchDistanceTags(e)},userPosition:function(e){if(e){var t=e.province,a=e.city,i=e.district;this.setData({currentDivision:a||t,currentProvince:t,currentArea:i})}},filterGoodsNumber:function(e){var t="确认";e>999?t="查看999+宝贝":e>0&&(t="查看"+e+"件宝贝"),this.setData({goodsNumberStr:t})},setQuickArea:function(e){e?this.setCheckedItemByDivisonAndGps():this.resetCheckedItem()}},methods:{areaLevelItemClick:function(e){var t,a=this,n=(e.currentTarget||{}).dataset||{},c=n.item,d=n.arealevel,s=c||{},o=s.id,h=s.hasChild;if("1"===d&&o!==this.data.checkedLevel1ItemId||"2"===d&&o!==this.data.checkedLevel2ItemId||"3"===d&&o!==this.data.checkedLevel3ItemId){"1"===d?h?(this.setData({checkedLevel1ItemId:o,checkedLevel2ItemId:"",checkedLevel3ItemId:"",divisionId:o,areaLevel3Data:[]}),this.fetchAreaLevelData("2")):this.setData({checkedLevel1ItemId:o,checkedLevel2ItemId:o,checkedLevel3ItemId:"",divisionId:o,areaLevel2Data:[(0,i.pi)({},c)],areaLevel3Data:[]}):"2"===d?h?(this.setData({checkedLevel2ItemId:o,checkedLevel3ItemId:"",divisionId:o}),this.fetchAreaLevelData("3")):this.setData({checkedLevel2ItemId:o,checkedLevel3ItemId:"",divisionId:o,areaLevel3Data:[]}):"3"===d&&this.setData({checkedLevel3ItemId:o}),this.setData({distanceCheckedIdx:null});var v=this.data.checkedLevel1ItemId?this.data.areaLevel1Data.find((function(e){return e.id===a.data.checkedLevel1ItemId})):"",l=this.data.checkedLevel2ItemId&&-1!==this.data.checkedLevel2ItemId?this.data.areaLevel2Data.find((function(e){return e.id===a.data.checkedLevel2ItemId})):"",u=this.data.checkedLevel3ItemId&&-1!==this.data.checkedLevel3ItemId?this.data.areaLevel3Data.find((function(e){return e.id===a.data.checkedLevel3ItemId})):"",I={province:v.na||"",city:l.na&&l.hasChild?l.na:"",area:u.na||l.na&&!l.hasChild?u.na||l.na:""};this.triggerEvent("areaFilterSearchGoodsNumber",{checkedItem:I,currentGps:this.data.currentGps}),(0,r.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkLocSelect",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",name:"选择区域",province:v.na||"",level0:v.na||"",city:l.na||"",level1:l.na||"",area:u.na||"",level2:u.na||""})}},fetchAreaLevelData:function(e){var t=this;(0,r.Up)({api:"mtop.taobao.idle.division.all.get",v:"3.0",data:{divisionId:this.data.divisionId,currentDivision:this.data.currentDivision,currentGPS:this.data.currentGPS}}).then((function(a){if(a.data){var i=a.data.divisionArea;"2"===e?t.setData({areaLevel2Data:i}):"3"===e&&t.setData({areaLevel3Data:i})}})).catch((function(e){}))},fetchAreaInfo:function(e){var t=e.split(","),a=t[0],i=t[1];this.fetchLocationInfo(a,i)},fetchDistanceTags:function(e,t){var a,i,n=this,c=e||this.properties.gps,d=t||(null===(a=this.properties.userPosition)||void 0===a?void 0:a.city)||(null===(i=this.properties.userPosition)||void 0===i?void 0:i.province)||"";(0,r.Up)({api:"mtop.taobao.idle.division.all.get",v:"3.0",data:{divisionId:1,currentDivision:d,currentGPS:c}}).then((function(e){var t;if(null===(t=e.data)||void 0===t?void 0:t.poiArea){var a=e.data.poiArea.map((function(e){return{text:e.na,value:e.radius||e.na,originItem:e}}));n.setData({distanceSelectItems:a})}})).catch((function(e){}))},fetchLocationInfo:function(e,t){var a=this;(0,r.Up)({api:"mtop.taobao.idle.division.by.gps",v:"1.0",data:{latitude:e,longitude:t}}).then((function(i){if(i.data){var n=i.data,c=n.area,d=n.city,s=n.prov;a.setData({currentProvince:s,currentArea:c,currentDivision:d}),r.tO.set(r.rj,{latitude:e,longitude:t,area:c,city:d,province:s},!1),a.fetchDistanceTags(e+","+t,d)}})).catch((function(e){}))},resetCheckedItem:function(){this.setData({areaLevel2Data:[{hasChild:!1,id:-1,na:"全国",pinyinAbb:""}],areaLevel3Data:[],checkedLevel1ItemId:-1,checkedLevel2ItemId:-1,checkedLevel3ItemId:null,divisionId:null,distanceCheckedIdx:null}),this.triggerEvent("areaFilterSearchGoodsNumber",{checkedItem:{province:"",city:"",area:""},currentGps:""})},confirmCheckedItem:function(){var e=this,t=this.data.checkedLevel1ItemId?this.data.areaLevel1Data.find((function(t){return t.id===e.data.checkedLevel1ItemId})):"",a=this.data.checkedLevel2ItemId&&-1!==this.data.checkedLevel2ItemId?this.data.areaLevel2Data.find((function(t){return t.id===e.data.checkedLevel2ItemId})):"",i=this.data.checkedLevel3ItemId&&-1!==this.data.checkedLevel3ItemId?this.data.areaLevel3Data.find((function(t){return t.id===e.data.checkedLevel3ItemId})):"",r={province:(null==t?void 0:t.na)||"",city:(null==a?void 0:a.na)&&(null==a?void 0:a.hasChild)?null==a?void 0:a.na:"",area:(null==i?void 0:i.na)||(null==a?void 0:a.na)&&!(null==a?void 0:a.hasChild)?(null==i?void 0:i.na)||(null==a?void 0:a.na):""},n=this.properties.areaSortIdx;this.triggerEvent("confirmCheckedArea",{checkedItem:r,areaSortIdx:n,currentGps:this.data.currentGps})},handleGetLocation:function(){var e;(0,r.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkGetGPS",{user_id:(null===(e=this.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""});var t=this;this.setData({positioning:!0}),(0,r.Yf)({type:"wgs84",success:function(e){var a=e.latitude,i=e.longitude;a&&i?(t.setData({currentGPS:a+","+i}),t.fetchAreaInfo(a+","+i),(0,r.CF)("GPS定位更新成功")):(0,r.CF)("GPS定位更新失败")},fail:function(e){(e||{}).errMsg.indexOf("fail auth deny")>-1&&t.triggerEvent("showLocationPop",{}),(0,r.CF)("GPS定位更新失败")},complete:function(e){t.setData({positioning:!1})}})},handleDistanceClick:function(e){var t,a=(e.currentTarget||{}).dataset||{},n=a.item,c=a.index;if(this.setData({distanceCheckedIdx:c}),(0,r.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkLoc",(0,i.pi)({user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",name:"当前位置",province:this.data.currentProvince,level0:this.data.currentProvince,city:this.data.currentDivision,level1:this.data.currentDivision,customDistance:0===c?"":this.data.distanceSelectItems[c]},n.originItem)),0===c)this.setCheckedItemByDivisonAndGps(),this.triggerEvent("confirmCheckedArea",{checkedItem:{province:this.data.currentProvince||"",city:this.data.currentDivision||"",area:""},areaSortIdx:this.data.areaSortIdx,currentGps:this.data.currentGPS,setQuickArea:!0}),this.triggerEvent("areaFilterSearchGoodsNumber",{checkedItem:{province:this.data.currentProvince||"",city:this.data.currentDivision||"",area:""},currentGps:this.data.currentGps});else{var d=this;this.triggerEvent("selectCustomDistance",{distance:d.data.distanceSelectItems[c],gps:d.data.currentGPS,areaSortIdx:d.properties.areaSortIdx,setQuickArea:!0}),this.triggerEvent("distanceClickSearchGoodsNumber",{distance:d.data.distanceSelectItems[c],gps:d.data.currentGPS})}},setCheckedItemByDivisonAndGps:function(){var e=this;(0,r.Up)({api:"mtop.taobao.idle.division.all.get",v:"3.0",data:{divisionId:1,currentDivision:this.data.currentDivision,currentGPS:this.data.currentGPS}}).then((function(t){var a,i;if(t.data){var n=t.data,c=n.divisionArea,d=n.poiArea,s=(null===(a=c[1])||void 0===a?void 0:a.id)||"",o=(null===(i=d[0])||void 0===i?void 0:i.id)||"",h=c.findIndex((function(e){return e.id===o}))>-1;s&&o&&(0,r.Up)({api:"mtop.taobao.idle.division.all.get",v:"3.0",data:{divisionId:s,currentDivision:e.data.currentDivision,currentGPS:e.data.currentGPS}}).then((function(t){if(t.data){var a=t.data.divisionArea,i=a.findIndex((function(e){return e.id===o}));o&&(h?e.setData({areaLevel1Data:c||[],areaLevel2Data:a||[],areaLevel3Data:[],checkedLevel1ItemId:s||"",checkedLevel2ItemId:o||"",checkedLevel3ItemId:""}):(0,r.Up)({api:"mtop.taobao.idle.division.all.get",v:"3.0",data:{divisionId:o,currentDivision:e.data.currentDivision,currentGPS:e.data.currentGPS}}).then((function(t){if(t.data){var r=t.data.divisionArea,n=r[0].id||"";e.setData({areaLevel1Data:c||[],areaLevel2Data:a||[],areaLevel3Data:r||[],checkedLevel1ItemId:s||"",checkedLevel2ItemId:o||"",checkedLevel3ItemId:n||""},(function(){i>-1&&e.setData({area2PositionHeight:96*i-200>0?96*i-200:0})}))}})).catch((function(e){})))}})).catch((function(e){}))}})).catch((function(e){}))}}})}},function(e){e.O(0,[9986,2993],(function(){return"gKEK",e(e.s="gKEK")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/result/area-drawer/index.js'});require("sub-package-search/pages/search/components/result/area-drawer/index.js");$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'choiceDrawerData']],[3,'valueList']])
Z(z[0])
Z([3,'handleItemClick'])
Z([3,'sorter-choice-item'])
Z([[7],[3,'idx']])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'valueId']],[[7],[3,'checkedValue']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'propId']],[[7],[3,'checkedField']]]],[[2,'&&'],[[2,'==='],[[7],[3,'checkedValue']],[1,'']],[[2,'!'],[[6],[[7],[3,'item']],[3,'valueId']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./sub-package-search/pages/search/components/result/choice-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var oV=_v()
_(r,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['bind:tap',4,'class',1,'data-index',2,'data-item',3],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,8,lY,oX,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,2,cW,e,s,gg,oV,'item','idx','idx')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/result/choice-drawer/index.wxml'] = [$gwx0_XC_2, './sub-package-search/pages/search/components/result/choice-drawer/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/result/choice-drawer/index.wxml'] = $gwx0_XC_2( './sub-package-search/pages/search/components/result/choice-drawer/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/result/choice-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/result/choice-drawer/index.js";define("sub-package-search/pages/search/components/result/choice-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[1769],{p3Lo:function(){Component({properties:{choiceDrawerData:{type:Object,value:{}},sortField:{type:String},sortValue:{type:String},choiceDrawerIdx:{type:Number,value:0}},data:{checkedValue:"",checkedField:""},observers:{choiceDrawerData:function(e){if("[]"!==JSON.stringify(e)){var t=(e||{}).checkedIdx,c=e.valueList[t].valueId;this.setData({checkedValue:c})}},sortField:function(e){this.setData({checkedField:e})},sortValue:function(e){this.setData({checkedValue:e})}},lifetimes:{attached:function(){}},methods:{handleItemClick:function(e){var t=(e.currentTarget||{}).dataset||{},c=t.item,i=t.index,a=c.valueId,r=void 0===a?"":a,d=c.propId,o=void 0===d?"":d;this.setData({checkedValue:r,checkedField:o}),"pos"===o?this.triggerEvent("needLocation",{checkedValue:r,checkedProp:o,checkedIdx:i,choiceDrawerIdx:this.data.choiceDrawerIdx}):this.triggerEvent("choiceSortConfirm",{checkedValue:r,checkedProp:o,checkedIdx:i,choiceDrawerIdx:this.data.choiceDrawerIdx})}}})}},function(e){e(e.s="p3Lo")}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/result/choice-drawer/index.js'});require("sub-package-search/pages/search/components/result/choice-drawer/index.js");$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'filterItemIdx'])
Z([3,'filterItem'])
Z([[6],[[7],[3,'filterData']],[3,'pvTermList']])
Z(z[0])
Z([3,'handleItemClick'])
Z([3,'filter-item'])
Z([[7],[3,'filterItemIdx']])
Z([[7],[3,'filterItem']])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterData']],[3,'pvTermList']],[3,'length']],[1,2]],[1,0]],[[2,'<'],[[2,'-'],[[6],[[6],[[7],[3,'filterData']],[3,'pvTermList']],[3,'length']],[[7],[3,'filterItemIdx']]],[1,3]]],[[2,'&&'],[[2,'==='],[[2,'%'],[[6],[[6],[[7],[3,'filterData']],[3,'pvTermList']],[3,'length']],[1,2]],[1,1]],[[2,'<'],[[2,'-'],[[6],[[6],[[7],[3,'filterData']],[3,'pvTermList']],[3,'length']],[[7],[3,'filterItemIdx']]],[1,2]]]],[1,'border-bottom:none;'],[1,'']])
Z([3,'handleItemAppear'])
Z(z[6])
Z(z[7])
Z([1,true])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'itemsStatusMap']],[[6],[[7],[3,'itemsStatusMap']],[[6],[[7],[3,'filterItem']],[3,'vid']]]],[[6],[[6],[[7],[3,'itemsStatusMap']],[[6],[[7],[3,'filterItem']],[3,'vid']]],[3,'checked']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./sub-package-search/pages/search/components/result/filter-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var x5=_v()
_(r,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['bind:tap',4,'class',1,'data-index',2,'data-item',3,'style',4],[],c8,f7,gg)
var lCB=_mz(z,'appear',['bind:appear',9,'data-index',1,'data-item',2,'noRepeat',3],[],c8,f7,gg)
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,13,c8,f7,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
_(h9,cAB)
return h9
}
x5.wxXCkey=4
_2z(z,2,o6,e,s,gg,x5,'filterItem','filterItemIdx','filterItemIdx')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/result/filter-drawer/index.wxml'] = [$gwx0_XC_3, './sub-package-search/pages/search/components/result/filter-drawer/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/result/filter-drawer/index.wxml'] = $gwx0_XC_3( './sub-package-search/pages/search/components/result/filter-drawer/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/result/filter-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/result/filter-drawer/index.js";define("sub-package-search/pages/search/components/result/filter-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof");require("../../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[7879],{Cd37:function(t,r,i){var a=i("3+UJ");Component({properties:{filterData:{type:Object,value:{}},filterItemsIdx:{type:Number},query:{type:String,value:""},userInfo:{type:Object,value:{}},searchBucketId:{type:String,value:""},searchFrom:{type:String,value:""},searchReqFromActivatePagePart:{type:String,value:""}},data:{itemsStatusMap:{}},observers:{filterData:function(e){if((null==e?void 0:e.vname)&&e.vids.length>0){var t=e.vids,r={};t.forEach((function(t){var i=e.pvTermList.find((function(e){return e.vid===t}));r[t]={checked:!0,item:i}})),this.setData({itemsStatusMap:r})}}},methods:{handleItemClick:function(e){var t,r=(e.currentTarget||{}).dataset||{},i=r.item,s=r.index,p=this.data.itemsStatusMap;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterCpvValue",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",cpvNavWlTbCatId:i.trackParams.cpvNavWlTbCatId||"",pName:i.pname,pId:i.pid,vName:null==i?void 0:i.vname,vId:i.vid,propertyIndex:this.properties.filterItemsIdx+1,valueIndex:parseInt(s,10)+1}),p[i.vid]&&p[i.vid].checked?p[i.vid]={checked:!1,item:i}:p[i.vid]={checked:!0,item:i},this.setData({itemsStatusMap:p})},resetCheckedItems:function(){this.setData({itemsStatusMap:{}})},confirmCheckedItems:function(){var t;if("object"==e(this.data.itemsStatusMap)){var r=[],i=this.data.itemsStatusMap,s=Object.keys(i),p=[];s.forEach((function(e){var t,a,s=i[e];s.checked&&(s.item&&(s.item.checked=!0),r.push(s.item),(null===(a=null===(t=s.item)||void 0===t?void 0:t.trackParams)||void 0===a?void 0:a.cpvNavWlTbCatId)&&p.push(s.item.trackParams.cpvNavWlTbCatId))}));var c=this.properties.filterItemsIdx,d=this.data.filterData;d.pvTermList=r,this.triggerEvent("confirmCheckedItems",{checkedItems:r,filterItemsIdx:c,tabCheckedItem:d}),(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkTopFilterConfirm",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",tabCheckedItem:d,checkedItems:r,cpvNavWlTbCatId:p.join(",")})}},handleItemAppear:function(e){var t,r=(e.currentTarget||{}).dataset||{},i=r.item,s=r.index;(0,a.Ko)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultExpFilterCpvValue",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",cpvNavWlTbCatId:i.trackParams.cpvNavWlTbCatId||"",pName:i.pname,pId:i.pid,vName:null==i?void 0:i.vname,vId:i.vid,propertyIndex:this.properties.filterItemsIdx+1,valueIndex:parseInt(s,10)+1})}}})}},function(e){e.O(0,[9986,2993],(function(){return"Cd37",e(e.s="Cd37")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/result/filter-drawer/index.js'});require("sub-package-search/pages/search/components/result/filter-drawer/index.js");$gwx0_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_4 || [];
function gz$gwx0_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showDrawer']])
Z([3,'1000'])
Z([3,'filterPanelDataPartIdx'])
Z([3,'filterPanelDataPartItem'])
Z([[7],[3,'panelData']])
Z(z[2])
Z([3,'sort-wrap'])
Z([[7],[3,'filterPanelDataPartItem']])
Z([[2,'?:'],[[2,'<'],[[7],[3,'filterPanelDataPartIdx']],[[2,'-'],[[6],[[7],[3,'panelData']],[3,'length']],[1,1]]],[1,'margin-bottom: 40rpx;'],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'filterPanelDataPartItem']],[3,'cardType']],[1,3081]])
Z([3,'filterItemIdx'])
Z([3,'filterItem'])
Z([[6],[[6],[[7],[3,'filterPanelDataPartItem']],[3,'cardData']],[3,'value']])
Z(z[10])
Z([3,'handleMultiCheckItemClick'])
Z([3,'sort-item'])
Z([[7],[3,'filterItem']])
Z([[7],[3,'filterItemIdx']])
Z([[7],[3,'filterPanelDataPartIdx']])
Z([[2,'?:'],[[6],[[7],[3,'filterItem']],[3,'selected']],[1,'background-color:#ffe60f;'],[1,'']])
Z([[2,'==='],[[6],[[7],[3,'filterItem']],[3,'valueId']],[1,'filterArea']])
Z([[2,'==='],[[6],[[7],[3,'filterPanelDataPartItem']],[3,'cardType']],[1,3085]])
Z([[2,'==='],[[6],[[7],[3,'filterPanelDataPartItem']],[3,'cardType']],[1,3083]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_4=true;
var x=['./sub-package-search/pages/search/components/result/filter-panel-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_4_1()
var tEB=_mz(z,'drawer',['visible',0,'zindex',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_mz(z,'view',['class',6,'data-item',1,'style',2],[],xIB,oHB,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,9,xIB,oHB,gg)){hMB.wxVkey=1
var oPB=_v()
_(hMB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_mz(z,'view',['catch:tap',14,'class',1,'data-item',2,'data-itemindex',3,'data-partindex',4,'style',5],[],tSB,aRB,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,20,tSB,aRB,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
_(eTB,oVB)
return eTB
}
oPB.wxXCkey=2
_2z(z,12,lQB,xIB,oHB,gg,oPB,'filterItem','filterItemIdx','filterItemIdx')
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,21,xIB,oHB,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,22,xIB,oHB,gg)){cOB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=2
_2z(z,4,bGB,e,s,gg,eFB,'filterPanelDataPartItem','filterPanelDataPartIdx','filterPanelDataPartIdx')
_(r,tEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/result/filter-panel-drawer/index.wxml'] = [$gwx0_XC_4, './sub-package-search/pages/search/components/result/filter-panel-drawer/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/result/filter-panel-drawer/index.wxml'] = $gwx0_XC_4( './sub-package-search/pages/search/components/result/filter-panel-drawer/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/result/filter-panel-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/result/filter-panel-drawer/index.js";define("sub-package-search/pages/search/components/result/filter-panel-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5811],{AZNh:function(e,r,a){var t=a("BDsD"),i=a("3+UJ");Component({properties:{show:{type:Boolean,value:!1},filterPanelData:{type:Array,value:[]},gps:{type:String,value:""},userPosition:{type:Object,value:{}},setQuickArea:{type:Boolean,value:!1},inDataCountRequest:{type:Boolean,value:!1},userInfo:{type:Object,value:{}},searchBucketId:{type:String,value:""},searchFrom:{type:String,value:""},searchReqFromActivatePagePart:{type:String,value:""},query:{type:String,value:""}},data:{showDrawer:!1,panelData:[],lowPrice:"",highPrice:"",currentDivision:"",currentProvince:"",currentArea:"",currentGPS:"",division:null},observers:{show:function(e){this.setData({showDrawer:!!e})},filterPanelData:function(e){this.setData({panelData:e})},gps:function(e){this.setData({currentGPS:e})},userPosition:function(e){if(e){var r=e.province,a=e.city,t=e.district;this.setData({currentDivision:a||r,currentProvince:r,currentArea:t})}},setQuickArea:function(e){var r=this.properties.filterPanelData,a=r.findIndex((function(e){var r;return"quickFilter"===(null===(r=null==e?void 0:e.cardData)||void 0===r?void 0:r.propId)}));if(a>-1){var t=(r[a].cardData.value||[]).findIndex((function(e){return"filterArea"===(null==e?void 0:e.valueId)}));t>-1&&(r[a].cardData.value[t].selected=!!e,this.setData({panelData:r}))}}},lifetimes:{created:function(){},attached:function(){},detached:function(){this.setData({showDrawer:!1})}},methods:{closeDrawer:function(){this.setData({showDrawer:!1})},handleMultiCheckItemClick:function(e){var r=this,a=(e.currentTarget||{}).dataset||{},c=a.item,o=a.itemindex,n=a.partindex,s=this.data.panelData;if("filterArea"!==c.valueId||this.data.currentDivision){c.selected=!c.selected,s[n].cardData.value[o]=c;var l=null;"filterArea"===c.valueId&&(l=c.selected?{province:this.data.currentProvince,city:this.data.currentDivision,area:""}:{province:"全国",city:"",area:""}),this.setData({panelData:s,division:l},(function(){var e;if(r.confirmCheckedItem(),"quickFilter"===s[n].cardData.propId){var a={panelData:r.data.panelData,lowPrice:r.data.lowPrice,highPrice:r.data.highPrice},o=r.getCheckedStr(a);(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterQikSelect",(0,t.pi)({user_id:(null===(e=r.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:r.properties.searchBucketId||"",query:r.properties.query||"",keyword:r.properties.query||"",search_from_page:r.properties.searchFrom||"",searchReqFromActivatePagePart:r.properties.searchReqFromActivatePagePart||"",name:c.valueName,propValueStr:JSON.stringify({searchFilter:o})},c))}}))}else this.handleUpdateLocation()},handleSingleCheckItemClick:function(e){var r=this,a=(e.currentTarget||{}).dataset||{},c=a.item,o=a.itemindex,n=a.partindex,s=this.data.panelData;s[n].cardData.checkedIdx=s[n].cardData.checkedIdx===o?"":o,this.setData({panelData:s},(function(){var e;if(r.confirmCheckedItem(),"publishDays"===s[n].cardData.propId){var a={panelData:r.data.panelData,lowPrice:r.data.lowPrice,highPrice:r.data.highPrice},o=r.getCheckedStr(a);(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterTimeSelect",(0,t.pi)({user_id:(null===(e=r.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:r.properties.searchBucketId||"",query:r.properties.query||"",keyword:r.properties.query||"",search_from_page:r.properties.searchFrom||"",searchReqFromActivatePagePart:r.properties.searchReqFromActivatePagePart||"",name:c.valueName,propValueStr:JSON.stringify({searchFilter:o})},c))}}))},handleLowPrice:function(e){var r,a=this,t=parseFloat(parseFloat(null===(r=null==e?void 0:e.detail)||void 0===r?void 0:r.value).toFixed(2));this.setData({lowPrice:Number.isNaN(t)?"":t},(function(){var e;if("number"==typeof a.data.lowPrice&&"number"==typeof a.data.highPrice&&a.data.highPrice<a.data.lowPrice)a.setData({highPrice:a.data.lowPrice,lowPrice:a.data.highPrice},(function(){var e;a.confirmCheckedItem();var r={panelData:a.data.panelData,lowPrice:a.data.lowPrice,highPrice:a.data.highPrice},t=a.getCheckedStr(r);(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterPriceInp",{user_id:(null===(e=a.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:a.properties.searchBucketId||"",query:a.properties.query||"",keyword:a.properties.query||"",search_from_page:a.properties.searchFrom||"",searchReqFromActivatePagePart:a.properties.searchReqFromActivatePagePart||"",propValueStr:JSON.stringify({searchFilter:t}),min:a.data.lowPrice})}));else{a.confirmCheckedItem();var r={panelData:a.data.panelData,lowPrice:a.data.lowPrice,highPrice:a.data.highPrice},t=a.getCheckedStr(r);(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterPriceInp",{user_id:(null===(e=a.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:a.properties.searchBucketId||"",query:a.properties.query||"",keyword:a.properties.query||"",search_from_page:a.properties.searchFrom||"",searchReqFromActivatePagePart:a.properties.searchReqFromActivatePagePart||"",propValueStr:JSON.stringify({searchFilter:t}),min:a.data.lowPrice})}}))},handleHighPrice:function(e){var r,a=this,t=parseFloat(parseFloat(null===(r=null==e?void 0:e.detail)||void 0===r?void 0:r.value).toFixed(2));this.setData({highPrice:Number.isNaN(t)?"":t},(function(){var e;if("number"==typeof a.data.lowPrice&&"number"==typeof a.data.highPrice&&a.data.highPrice<a.data.lowPrice)a.setData({highPrice:a.data.lowPrice,lowPrice:a.data.highPrice},(function(){var e;a.confirmCheckedItem();var r={panelData:a.data.panelData,lowPrice:a.data.lowPrice,highPrice:a.data.highPrice},t=a.getCheckedStr(r);(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterPriceConf",{user_id:(null===(e=a.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:a.properties.searchBucketId||"",query:a.properties.query||"",keyword:a.properties.query||"",search_from_page:a.properties.searchFrom||"",searchReqFromActivatePagePart:a.properties.searchReqFromActivatePagePart||"",propValueStr:JSON.stringify({searchFilter:t}),max:a.data.highPrice})}));else{a.confirmCheckedItem();var r={panelData:a.data.panelData,lowPrice:a.data.lowPrice,highPrice:a.data.highPrice},t=a.getCheckedStr(r);(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterPriceConf",{user_id:(null===(e=a.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:a.properties.searchBucketId||"",query:a.properties.query||"",keyword:a.properties.query||"",search_from_page:a.properties.searchFrom||"",searchReqFromActivatePagePart:a.properties.searchReqFromActivatePagePart||"",propValueStr:JSON.stringify({searchFilter:t}),max:a.data.highPrice})}}))},resetCheckedItem:function(){var e=this,r=this.data.panelData;r.forEach((function(e){e.cardData.checkedIdx=null,e.cardData.value.forEach((function(e){e.selected=!1}))})),this.setData({panelData:r,lowPrice:"",highPrice:"",division:this.data.setQuickArea?{province:"全国",city:"",area:""}:null},(function(){e.confirmCheckedItem()}))},confirmCheckedItem:function(){var e={panelData:this.data.panelData,lowPrice:this.data.lowPrice,highPrice:this.data.highPrice},r=this.getCheckedStr(e);this.triggerEvent("filterPanelConfirm",{dataStr:r,division:this.data.division})},getCheckedStr:function(e){var r=e.panelData,a=e.lowPrice,t=e.highPrice,i=r.map((function(e){var r=(e||{}).cardData||{},i=r.propId,c=r.value,o=r.checkedIdx,n=c.filter((function(e,r){return e.selected||r===o})).map((function(e){return e.valueId})).join(",");return"priceRange"===i?""!==a||""!==t?i+":"+(""!==a?a:"undefined")+","+(""!==t?t:"undefined"):"":n?i+":"+n:""})).filter((function(e){return e})).join(";");return i.indexOf(";")>-1?i+";":i},handleUpdateLocation:function(){var e;(0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkGetGPS",{user_id:(null===(e=this.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""});var r=this;(0,i.Yf)({type:"wgs84",success:function(e){var a=e.latitude,t=e.longitude;a&&t&&(r.setData({currentGPS:a+","+t}),r.fetchLocationInfo(""+a,""+t))},fail:function(e){(e||{}).errMsg.indexOf("fail auth deny")>-1&&r.triggerEvent("showLocationPop",{}),(0,i.CF)("GPS定位更新失败")}})},fetchLocationInfo:function(e,r){var a=this;(0,i.Up)({api:"mtop.taobao.idle.division.by.gps",v:"1.0",data:{latitude:e,longitude:r}}).then((function(t){if(t.data){var c=t.data,o=c.area,n=c.city,s=c.prov;a.setData({currentProvince:s,currentArea:o,currentDivision:n}),i.tO.set(i.rj,{latitude:e,longitude:r,area:o,city:n,province:s},!1)}})).catch((function(e){}))},closeFilterDrawer:function(){this.triggerEvent("closePanelDrawer",{})},handleInput:function(e){var r=(e.detail||{}).value;if(r){var a=Number(r),t=r.split(".")||[],c=2===t.length?t[1].length:0,o=r.split("");if(o.pop(),Number.isNaN(a))return o.join("");if(a>1e8)return(0,i.CF)("价格必须在0元与1亿元之间"),o.join("");if(c>2)return o.join("")}}}})}},function(e){e.O(0,[9986,2993],(function(){return"AZNh",e(e.s="AZNh")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/result/filter-panel-drawer/index.js'});require("sub-package-search/pages/search/components/result/filter-panel-drawer/index.js");$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'intoViewId']])
Z([a,[[7],[3,'scrollTop']],[3,'rpx']])
Z([[7],[3,'scrollAnimation']])
Z([1,false])
Z([[2,'!'],[[7],[3,'showFeedsMask']]])
Z([a,[3,'width:100vw;height:'],[[7],[3,'resultHeight']],[3,'px;']])
Z([[2,'!'],[[7],[3,'noResult']]])
Z([[6],[[6],[[6],[[7],[3,'bannerData']],[3,'main']],[3,'exContent']],[3,'imageUrl']])
Z([3,'handleBannerAppear'])
Z(z[0])
Z([3,'handleBarScroll'])
Z([[7],[3,'container']])
Z([[7],[3,'totalBarHeight']])
Z([1,99])
Z([3,'result-content'])
Z([3,'filterbar'])
Z([[7],[3,'showfilterBarBackground']])
Z([[7],[3,'initFilterBar']])
Z([3,'filter-wrap'])
Z([3,'result-filter-wrap'])
Z([3,'sorterIdx'])
Z([3,'sorterElement'])
Z([[7],[3,'sorterStatus']])
Z(z[21])
Z([3,'sortItemClick'])
Z([3,'sorter-item'])
Z([[7],[3,'sorterIdx']])
Z([[7],[3,'sorterElement']])
Z([[2,'==='],[[6],[[7],[3,'sorterElement']],[3,'type']],[1,'SortSingleChoiceList']])
Z([[2,'==='],[[6],[[7],[3,'sorterElement']],[3,'type']],[1,'SortStatusButton']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'sortField']],[1,'price']],[[2,'>'],[[6],[[6],[[7],[3,'sorterElement']],[3,'valueList']],[3,'length']],[1,1]]])
Z([[2,'==='],[[6],[[7],[3,'sorterElement']],[3,'type']],[1,'Client_AreaFilter']])
Z([3,'filterItemIdx'])
Z([3,'element'])
Z([[7],[3,'filterStatus']])
Z(z[33])
Z([[2,'==='],[[6],[[7],[3,'element']],[3,'type']],[1,'CpvNavFilter']])
Z([3,'handleFilterItemAppear'])
Z([[7],[3,'filterItemIdx']])
Z([[7],[3,'element']])
Z(z[0])
Z([[2,'&&'],[[7],[3,'showDrawer']],[[2,'==='],[[7],[3,'drawerType']],[1,'SORT_CHOICE_DRAWER']]])
Z([3,'handleChoiceSortConfirm'])
Z([3,'handleNeedLocation'])
Z([[7],[3,'choiceDrawerData']])
Z([[7],[3,'choiceDrawerIdx']])
Z([[7],[3,'sortField']])
Z([[7],[3,'sortValue']])
Z([[7],[3,'areaLevel1Data']])
Z([[7],[3,'areaSortIdx']])
Z([3,'handleAreaFilterSearchGoodsNumber'])
Z([3,'handleAreaCheckedConfirm'])
Z([3,'handleDistanceClickSearchGoodsNumber'])
Z([3,'handleSelectDistance'])
Z([3,'openLocationPop'])
Z([[7],[3,'filterGoodsNumber']])
Z([[7],[3,'gps']])
Z([[7],[3,'inDataCountRequest']])
Z([[7],[3,'query']])
Z([[7],[3,'searchBucketId']])
Z([[7],[3,'searchFrom']])
Z([[7],[3,'searchReqFromActivatePagePart']])
Z([[7],[3,'setQuickArea']])
Z([[7],[3,'userInfo']])
Z([[7],[3,'userPositionJson']])
Z([[2,'&&'],[[7],[3,'showDrawer']],[[2,'==='],[[7],[3,'drawerType']],[1,'FILTER_DRAWER']]])
Z([3,'handleFilterDrawerConfirm'])
Z([[7],[3,'filterDrawerData']])
Z([[7],[3,'filterItemsIdx']])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[64])
Z([[2,'!'],[[7],[3,'noFeeds']]])
Z([3,'feeds-wrap'])
Z([[7],[3,'showFeedsMask']])
Z([[7],[3,'locationReady']])
Z([3,'handleItemClick'])
Z([3,'fetchSearchResultData'])
Z([3,'min-height: 100vh;position:relatvie;z-index: -1;'])
Z([3,'search'])
Z([3,'16'])
Z([[7],[3,'next']])
Z([[7],[3,'feedsList']])
Z(z[4])
Z([[7],[3,'resetFeeds']])
Z([3,'onRobotHelperAppear'])
Z([[6],[[7],[3,'robotHelperData']],[3,'jumpUrl']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'noFeeds']]],[[6],[[7],[3,'feedsList']],[3,'length']]],[[2,'<='],[[6],[[7],[3,'feedsList']],[3,'length']],[1,4]]],[[6],[[7],[3,'robotHelperData']],[3,'jumpUrl']]])
Z([3,'robot-helper-pop'])
Z([3,'icon'])
Z([3,'80'])
Z([3,'aspectFill'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01S0zvl721f5oaA8gJc_!!6000000007011-2-tps-120-120.png'])
Z(z[93])
Z(z[88])
Z(z[88])
Z(z[89])
Z([1,'center'])
Z([[7],[3,'showLocationPop']])
Z([3,'handleClosePanelDrawer'])
Z([3,'handleFilterPanelConfirm'])
Z(z[55])
Z([[7],[3,'filterPanelData']])
Z(z[57])
Z(z[58])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z([[2,'&&'],[[7],[3,'showDrawer']],[[2,'==='],[[7],[3,'drawerType']],[1,'FILTER_PANEL_DRAWER']]])
Z(z[64])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./sub-package-search/pages/search/components/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var fYB=_mz(z,'scroll-view',['enableBackToTop',0,'scrollIntoView',1,'scrollTop',1,'scrollWithAnimation',2,'scrollX',3,'scrollY',4,'style',5],[],e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,7,e,s,gg)){cZB.wxVkey=1
var h1B=_n('view')
var o2B=_v()
_(h1B,o2B)
if(_oz(z,8,e,s,gg)){o2B.wxVkey=1
var l5B=_mz(z,'appear',['bind:appear',9,'noRepeat',1],[],e,s,gg)
_(o2B,l5B)
}
var a6B=_mz(z,'mp-sticky',['bindscroll',11,'container',1,'offsetTop',2,'zIndex',3],[],e,s,gg)
var t7B=_mz(z,'view',['class',15,'id',1],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,17,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,18,e,s,gg)){b9B.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',19,e,s,gg)
var fCC=_n('view')
_rz(z,fCC,'class',20,e,s,gg)
var cDC=_v()
_(fCC,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_mz(z,'view',['bind:tap',25,'class',1,'data-index',2,'data-item',3],[],cGC,oFC,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,29,cGC,oFC,gg)){tKC.wxVkey=1
}
var eLC=_v()
_(aJC,eLC)
if(_oz(z,30,cGC,oFC,gg)){eLC.wxVkey=1
var oNC=_v()
_(eLC,oNC)
if(_oz(z,31,cGC,oFC,gg)){oNC.wxVkey=1
}
oNC.wxXCkey=1
}
var bMC=_v()
_(aJC,bMC)
if(_oz(z,32,cGC,oFC,gg)){bMC.wxVkey=1
}
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
_(oHC,aJC)
return oHC
}
cDC.wxXCkey=2
_2z(z,23,hEC,e,s,gg,cDC,'sorterElement','sorterIdx','sorterIdx')
var xOC=_v()
_(fCC,xOC)
var oPC=function(cRC,fQC,hSC,gg){
var cUC=_v()
_(hSC,cUC)
if(_oz(z,37,cRC,fQC,gg)){cUC.wxVkey=1
var oVC=_mz(z,'appear',['bind:appear',38,'data-index',1,'data-item',2,'noRepeat',3],[],cRC,fQC,gg)
_(cUC,oVC)
}
cUC.wxXCkey=1
cUC.wxXCkey=3
return hSC
}
xOC.wxXCkey=4
_2z(z,35,oPC,e,s,gg,xOC,'element','filterItemIdx','filterItemIdx')
_(o0B,fCC)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,42,e,s,gg)){xAC.wxVkey=1
var lWC=_mz(z,'choice-drawer',['bind:choiceSortConfirm',43,'bind:needLocation',1,'choiceDrawerData',2,'choiceDrawerIdx',3,'sortField',4,'sortValue',5],[],e,s,gg)
_(xAC,lWC)
}
var aXC=_mz(z,'area-drawer',['areaLevel1Data',49,'areaSortIdx',1,'bind:areaFilterSearchGoodsNumber',2,'bind:confirmCheckedArea',3,'bind:distanceClickSearchGoodsNumber',4,'bind:selectCustomDistance',5,'bind:showLocationPop',6,'filterGoodsNumber',7,'gps',8,'inDataCountRequest',9,'query',10,'searchBucketId',11,'searchFrom',12,'searchReqFromActivatePagePart',13,'setQuickArea',14,'userInfo',15,'userPosition',16],[],e,s,gg)
_(o0B,aXC)
var oBC=_v()
_(o0B,oBC)
if(_oz(z,66,e,s,gg)){oBC.wxVkey=1
var tYC=_mz(z,'filter-drawer',['bind:confirmCheckedItems',67,'filterData',1,'filterItemsIdx',2,'query',3,'searchBucketId',4,'searchFrom',5,'searchReqFromActivatePagePart',6,'userInfo',7],[],e,s,gg)
_(oBC,tYC)
}
xAC.wxXCkey=1
xAC.wxXCkey=3
oBC.wxXCkey=1
oBC.wxXCkey=3
_(b9B,o0B)
}
else{b9B.wxVkey=2
}
e8B.wxXCkey=1
b9B.wxXCkey=1
b9B.wxXCkey=3
_(a6B,t7B)
_(h1B,a6B)
var c3B=_v()
_(h1B,c3B)
if(_oz(z,75,e,s,gg)){c3B.wxVkey=1
var eZC=_n('view')
_rz(z,eZC,'class',76,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,77,e,s,gg)){b1C.wxVkey=1
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,78,e,s,gg)){o2C.wxVkey=1
var x3C=_mz(z,'flowview',['bind:itemClick',79,'bind:loadmore',1,'feedsStyle',2,'feedsType',3,'gap',4,'hasMore',5,'list',6,'noSkeleton',7,'resetFeeds',8],[],e,s,gg)
_(o2C,x3C)
}
b1C.wxXCkey=1
o2C.wxXCkey=1
o2C.wxXCkey=3
_(c3B,eZC)
}
else{c3B.wxVkey=2
var o4C=_n('appear')
_rz(z,o4C,'bind:appear',88,e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,89,e,s,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
_(c3B,o4C)
}
var o4B=_v()
_(h1B,o4B)
if(_oz(z,90,e,s,gg)){o4B.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',91,e,s,gg)
var h7C=_mz(z,'fish-image',['class',92,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(c6C,h7C)
var o8C=_n('appear')
_rz(z,o8C,'bind:appear',97,e,s,gg)
_(c6C,o8C)
_(o4B,c6C)
}
o2B.wxXCkey=1
o2B.wxXCkey=3
c3B.wxXCkey=1
c3B.wxXCkey=3
c3B.wxXCkey=3
o4B.wxXCkey=1
o4B.wxXCkey=3
_(cZB,h1B)
}
else{cZB.wxVkey=2
var c9C=_n('appear')
_rz(z,c9C,'bind:appear',98,e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,99,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
_(cZB,c9C)
}
cZB.wxXCkey=1
cZB.wxXCkey=3
cZB.wxXCkey=3
_(r,fYB)
var lAD=_mz(z,'t-popup',['placement',100,'visible',1],[],e,s,gg)
_(r,lAD)
var aBD=_mz(z,'filter-panel-drawer',['bind:closePanelDrawer',102,'bind:filterPanelConfirm',1,'bind:showLocationPop',2,'filterPanelData',3,'gps',4,'inDataCountRequest',5,'query',6,'searchBucketId',7,'searchFrom',8,'searchReqFromActivatePagePart',9,'setQuickArea',10,'show',11,'userInfo',12,'userPosition',13],[],e,s,gg)
_(r,aBD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/result/index.wxml'] = [$gwx0_XC_5, './sub-package-search/pages/search/components/result/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/result/index.wxml'] = $gwx0_XC_5( './sub-package-search/pages/search/components/result/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/result/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/result/index.js";define("sub-package-search/pages/search/components/result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[4880],{KBrD:function(e,t,r){var i=r("BDsD"),a=r("3+UJ"),s=((0,a.Zb)("Search/Result").printInfo,function(e){var t=e.find((function(e){return e.major}));if(t||e.length>0){var r=t||e[0],i=r.widthSize/r.heightSize,a=352;return i>1.14&&(a=264),i<.89&&(a=440),{url:(null==t?void 0:t.url)||e[0].url,height:a}}return{url:"",height:0}}),o=function(e){a.EA.$getWxOpenIdInfo().then((function(t){(0,a.Up)({api:"mtop.taobao.idle.wx.user.search.keyword",v:"1.0",data:{openId:t.openId,unionId:t.unionId,keyword:e,platform:"ios"===a.OB.platform?"iphone":"android",pushId:110}})}))},n=!1;Component({properties:{query:{type:String,value:""},totalBarHeight:{type:Number,value:0},source:{type:String,value:""},activeSearch:{type:Boolean,value:!1},fromCombo:{type:Boolean,value:!1},forceUseInputKeyword:{type:Boolean,value:!1},forceUseTppRepair:{type:Boolean,value:!1},supportFlexFilter:{type:Boolean,value:!0},suggestBucketNum:{type:Number,value:-1},suggestRn:{type:String,value:""},shadeBucketNum:{type:Number,value:-1},shadeRn:{type:String,value:""},fromKits:{type:Boolean,value:!1},fromLeaf:{type:Boolean,value:!1},searchReqFromActivatePagePart:{type:String,value:""},searchFrom:{type:String,value:""},searchBucketId:{type:String,value:""},userInfo:{type:Object,value:{}},robotHelperData:{type:Object,value:{}}},data:{tempData:{},showfilterBarBackground:!1,noResult:!1,noFeeds:!1,resultHeight:0,feedsHeight:0,initFilterBar:!1,bannerData:{},sorter:[],filter:[],areaLevel1Data:[],areaSortIdx:null,filterPanelData:[],choiceDrawerData:[],choiceDrawerIdx:null,filterDrawerData:[],filterItemsIdx:null,drawerType:"",showDrawer:!1,showFeedsMask:!1,showPageMask:!1,showLocationPop:!1,sorterStatus:[],filterStatus:[],resetFeeds:!1,feedsList:[],next:!0,tabList:[],searchFilter:"",divisionList:[],divisionShowText:"",customGps:"",gps:"",customDistance:null,sortField:"",sortValue:"",userPositionJson:null,fromFilter:!1,pageNumber:1,rowsPerPage:20,searchReqFromActivatePagePart:"",locationReady:!1,setQuickArea:!1,filterGoodsNumber:0,inDataCountRequest:!1,enterTime:0,intoViewId:"",scrollAnimation:!1,scrollTop:0,continueCount:0},observers:{query:function(e){this.setData({initFilterBar:!1})}},lifetimes:{created:function(){},attached:function(){var e;this.initGps(),this.fetchAreaData();var t=a.OB.systemInfo,r=t.statusBarHeight,i=t.screenHeight,s=r+("android"===t.platform?48:44),o=i-s-16/(750/t.screenWidth),n=parseInt(""+(new Date).getTime()/1e3,10);this.setData({resultHeight:i-s,feedsHeight:o,enterTime:n}),(0,a.Ko)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResult",{loginStatus:"success"===this.data.userInfo.loginResult,user_id:(null===(e=this.data.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.data.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||""})},detached:function(){var e,t=parseInt(""+(new Date).getTime()/1e3,10)-this.data.enterTime;(0,a.DR)("/idleFishWechatMiniProgram.pageHome.wxMini_SearchResultStay",{stay_time:t,loginStatus:"success"===(null===(e=this.properties.userInfo)||void 0===e?void 0:e.loginResult)})}},methods:{initGps:function(){var e=this;wx.getSetting({success:function(t){t.authSetting["scope.userLocation"]?(a.tO.get(a.rj,!1).then((function(t){if(t){var r=t.province,i=t.city,a=t.area,s=t.longitude,o=t.latitude;e.setData({userPositionJson:{province:r,city:i,district:a},gps:o+","+s}),console.log("搜索结果页 设置地理位置",{province:r,city:i,district:a},o+","+s)}e.setData({locationReady:!0},(function(){e.fetchSearchResultData()}))})).catch((function(t){e.setData({locationReady:!0},(function(){e.fetchSearchResultData()}))})),(0,a.Yf)({type:"wgs84",success:function(t){var r=t.latitude,i=t.longitude;r&&i&&e.getCityByGps(r,i)}})):e.setData({locationReady:!0},(function(){e.fetchSearchResultData()}))},fail:function(){e.setData({locationReady:!0},(function(){e.fetchSearchResultData()}))}})},getCityByGps:function(e,t,r){var i=this;(0,a.Up)({api:"mtop.taobao.idle.division.by.gps",v:"1.0",data:{latitude:e,longitude:t}}).then((function(s){if(s.data){var o=s.data,n=o.city,c=o.prov,u=o.area;a.tO.set(a.rj,{latitude:e,longitude:t,area:u,city:n,province:c},!1),i.setData({userPositionJson:{province:c,city:n,district:u},gps:e+","+t},(function(){r&&r()}))}})).catch((function(e){}))},changeFilterSearch:function(){var e,t,r,i=this;this.setData({scrollAnimation:!1}),this.setData({pageNumber:1,resetFeeds:!this.data.resetFeeds,noFeeds:!1,noResult:!1,next:!0,feedsList:[],scrollTop:(null===(r=null===(t=null===(e=this.data.bannerData)||void 0===e?void 0:e.main)||void 0===t?void 0:t.exContent)||void 0===r?void 0:r.imageUrl)?208:0},(function(){i.fetchSearchResultData(),i.fetchSearchResultDataNumber()}))},fetchSearchResultData:function(){var e,t=this;if(!n){n=!0,(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkRefresh",{user_id:(null===(e=this.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""});var r={keyword:this.properties.query,clientModifiedCpvNavigatorJson:JSON.stringify({fromClient:0!==this.data.tabList.length,tabList:this.data.tabList}),propValueStr:JSON.stringify({searchFilter:this.data.searchFilter}),extraFilterValue:JSON.stringify({divisionList:this.data.divisionList,excludeMultiPlacesSellers:0}),customGps:this.data.customGps,customDistance:this.data.customDistance,sortField:this.data.sortField,sortValue:this.data.sortValue,userPositionJson:JSON.stringify(this.data.userPositionJson),fromFilter:this.data.fromFilter,pageNumber:this.data.pageNumber,rowsPerPage:this.data.rowsPerPage,bizFrom:"miniHome",searchReqFromPage:"xyMiniHome",searchTabType:"SEARCH_TAB_MAIN",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart,source:this.properties.source,activeSearch:this.properties.activeSearch,fromCombo:this.properties.fromCombo,forceUseInputKeyword:this.properties.forceUseInputKeyword,forceUseTppRepair:this.properties.forceUseTppRepair,supportFlexFilter:this.properties.supportFlexFilter,suggestBucketNum:this.properties.suggestBucketNum,suggestRn:this.properties.suggestRn,shadeBucketNum:this.properties.shadeBucketNum,shadeRn:this.properties.shadeRn,fromKits:this.properties.fromKits,fromLeaf:this.properties.fromLeaf,gps:this.data.gps};(0,a.Up)({api:"mtop.taobao.idlemtopsearch.wx.search",v:"1.0",data:r}).then((function(e){var r,i,c,u,h;if(n=!1,e.data){var p=e.data,l=p.flexFilter,d=p.filterPanelDO,m=p.resultList,f=p.resultInfo,g=p.banner,v=(f||{}).hasNextPage;if((e.data.bucketId||0===e.data.bucketId)&&t.triggerEvent("updateSearchBucketId",{searchBucketId:""+e.data.bucketId}),!t.data.initFilterBar)if(l&&d){var y=l.data,S=y.find((function(e){return"sorter"===e.name})).element||[],F=y.find((function(e){return"filter"===e.name})).element||[];t.updateSorterAndFilterStatus(S,F),t.setData({sorter:S,filter:F,bannerData:(null===(r=null==g?void 0:g.data)||void 0===r?void 0:r.item)||{},noResult:!1,filterPanelData:d,initFilterBar:!0})}else t.setData({bannerData:(null===(i=null==g?void 0:g.data)||void 0===i?void 0:i.item)||{},noResult:!0,initFilterBar:!0},(function(){o(t.properties.query)}));if(m.length>0){var k=(u=m,h={user_id:(null===(c=t.properties.userInfo)||void 0===c?void 0:c.munb)||"",bucket_id:t.properties.searchBucketId||"",query:t.properties.query||"",keyword:t.properties.query||"",search_from_page:t.properties.searchFrom||"",searchReqFromActivatePagePart:t.properties.searchReqFromActivatePagePart||""},0!==u.length&&Array.isArray(u)?u.map((function(e){try{var t=((e.data||{}).item||{}).main||{},r=t.clickParam,i=t.exContent,o=t.targetUrl,n=i||{},c=n.itemId,u=void 0===c?"":c,p=n.title,l=void 0===p?"":p,d=n.richTitle,m=n.picHeight,f=n.picWidth,g=n.picUrl,v=n.price,y=n.userAvatarUrl,S=n.userActiveUrl,F=n.jump2XianYuHao,k=n.gpsInfo,I=void 0===k?{}:k,P=n.showVideoIcon,D=n.stuffStatusTagUrl,R=n.stuffStatusTagWidth,w=n.stuffStatusTagHeight,q=n.area,_=n.distanceTag,x=n.fishTags,b=(n.detailParams||{}).userNick,C=void 0===b?"":b,A=(0,a.mr)(x),B=y,T=s([{widthSize:f,heightSize:m,major:!0,type:0,url:g}]),M=function(e){return e.map((function(e){var t=e.text,r=e.textColor,i=e.textSize,a=e.fontFamily,s=e.marginLeft,o=e.marginBottom,n=e.marginRight,c=e.marginTop;return{styleStr:(a?"font-family:"+a+";":"")+(r?"color:"+r+";":"")+(i?"font-size:"+2*i+"rpx;":"")+(s?"margin-left"+2*s+"rpx":"")+(o?"margin-bottom:"+2*o+"rpx":"")+(n?"margin-right:"+2*n+"rpx":"")+(c?"margin-top:"+2*c+"rpx":""),text:t}}))}(v);return{itemId:u,title:l,mainPicture:T.url,mainHeight:T.height,r1:A.r1,r2:A.r2,r3:A.r3,r4:A.r4,originPrice:(0,a.T4)(M),price:M,sellerAvatar:B,area:q,redirectUrl:o,personalUrl:null==F?void 0:F.targetUrl,personalTrackParams:null==F?void 0:F.clickParam,trackParams:r,cardType:"",gpsInfo:I,nickname:C,isVideo:P,stuffStatusTagUrl:D,stuffStatusTagWidth:R,stuffStatusTagHeight:w,richTitle:d.slice(0,1),userActiveUrl:S,distanceTag:_,ex:h,oriItem:e,images:[{widthSize:f,heightSize:m,url:g}]}}catch(e){return{cardType:"hide"}}})).filter((function(e){if("hide"===e.cardType)return!1;if((0,a.x5)(e))return!1;if(e.itemId){var t=e.title,r=e.mainPicture,i=e.mainHeight,s=e.sellerAvatar,o=e.area,n=e.redirectUrl;return t&&r&&i&&s&&o&&n}return!0})):[]);t.setData({feedsList:k,pageNumber:t.data.pageNumber+1,next:v},(function(){k.length<6?t.data.continueCount<3&&v?(t.data.continueCount+=1,setTimeout((function(){t.fetchSearchResultData()}),400)):(t.setData({next:!1}),t.data.continueCount=0):t.data.continueCount=0})),m.length<=4&&o(t.properties.query)}else 1!==t.data.pageNumber||v?t.setData({next:v}):t.setData({noFeeds:!0,next:v})}else t.setData({noResult:!0},(function(){o(t.properties.query)}))})).catch((function(e){n=!1,t.setData({noResult:!0},(function(){o(t.properties.query)}))}))}},fetchSearchResultDataNumber:function(e){var t=this;if(!this.data.inDataCountRequest){this.setData({inDataCountRequest:!0});var r={keyword:this.properties.query,clientModifiedCpvNavigatorJson:JSON.stringify({fromClient:0!==this.data.tabList.length,tabList:this.data.tabList}),propValueStr:JSON.stringify({searchFilter:this.data.searchFilter}),extraFilterValue:JSON.stringify({divisionList:this.data.divisionList,excludeMultiPlacesSellers:0}),customGps:this.data.customGps,customDistance:this.data.customDistance,sortField:this.data.sortField,sortValue:this.data.sortValue,userPositionJson:JSON.stringify(this.data.userPositionJson),fromFilter:this.data.fromFilter,bizFrom:"miniHome",searchReqFromPage:"xyMiniHome",searchTabType:"SEARCH_TAB_MAIN",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart,source:this.properties.source,activeSearch:this.properties.activeSearch,fromCombo:this.properties.fromCombo,forceUseInputKeyword:this.properties.forceUseInputKeyword,forceUseTppRepair:this.properties.forceUseTppRepair,supportFlexFilter:this.properties.supportFlexFilter,suggestBucketNum:this.properties.suggestBucketNum,suggestRn:this.properties.suggestRn,shadeBucketNum:this.properties.shadeBucketNum,shadeRn:this.properties.shadeRn,fromKits:this.properties.fromKits,fromLeaf:this.properties.fromLeaf,gps:this.data.gps};(0,a.Up)({api:"mtop.taobao.idle.filter.hitnum.wx.get",v:"1.0",data:(0,i.pi)((0,i.pi)({},r),e)}).then((function(e){if(e.data){var r=e.data.hitnum;0===r&&(0,a.CF)("暂无匹配的宝贝，减少筛选条件试试"),t.setData({inDataCountRequest:!1,filterGoodsNumber:r})}})).catch((function(e){}))}},fetchAreaData:function(){var e=this;(0,a.Up)({api:"mtop.taobao.idle.division.all.get",v:"3.0"}).then((function(t){if(t.data){var r=t.data.divisionArea;e.setData({areaLevel1Data:r})}})).catch((function(e){}))},fetchFilterGoodsCount:function(){(0,a.Up)({api:"mtop.taobao.idle.filter.hitnum.get",v:"1.0",data:{keyword:this.properties.query}}).then((function(e){})).catch((function(e){}))},updateSorterAndFilterStatus:function(e,t){if(e||t){var r=e?e.map((function(e){if("SortSingleChoiceList"===e.filterType||"SortStatusButton"===e.filterType){var t=e.data.initIndex,r=void 0===t?0:t;return(0,i.pi)({checkedIdx:r,type:e.filterType,openDrawer:!1},e.data)}return"Client_AreaFilter"===e.filterType?{checked:!1,openDrawer:!1,type:e.filterType}:{}})):[],a=t?t.map((function(e){return(0,i.pi)({openDrawer:!1,type:e.filterType},e.data)})):[];this.setData({sorterStatus:r,filterStatus:a,initFilterBar:!1})}},sortItemClick:function(e){var t=(e.currentTarget||{}).dataset||{},r=t.item,i=t.index;"SortSingleChoiceList"===r.type&&this.sortChoiceShowClick(r,i),"SortStatusButton"===r.type&&this.sortButtonClick(r,i),"Client_AreaFilter"===r.type&&this.areaButtonClick(r,i)},sortChoiceShowClick:function(e,t){var r,s=this,o=this.data.sorterStatus,n=this.data.filterStatus;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortChose",(0,i.pi)({user_id:(null===(r=this.properties.userInfo)||void 0===r?void 0:r.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},this.data.sorter[t])),o&&(o[t].openDrawer=!o[t].openDrawer),o.forEach((function(e,r){r!==parseInt(t,10)&&(o[r].checkedIdx=o[r].initIndex,o[r].openDrawer=!1)})),n.forEach((function(e,t){n[t].openDrawer=!1}));var c=o[t].valueList.findIndex((function(e){return""===s.data.sortField&&""===s.data.sortValue&&!e.propId&&!e.valueId||e.propId===s.data.sortField&&e.valueId===s.data.sortValue}));o[t].checkedIdx=c>-1?c:0,this.setData({sortField:o[t].valueList[o[t].checkedIdx].propId||"",sortValue:o[t].valueList[o[t].checkedIdx].valueId||"",sorterStatus:o,filterStatus:n,filterItemsIdx:null,choiceDrawerData:o[t].openDrawer?o[t]:[]}),this.handleDrawer(!!o[t].openDrawer,"SORT_CHOICE_DRAWER")},sortButtonClick:function(e,t){var r,s,o,n,c=this.data.sorterStatus[t],u=c||{},h=u.checkedIdx,p=void 0===h?0:h,l=u.valueList,d=l[p],m=d.propId,f=d.valueId,g=0,v=m,y="",S=this.data.sorterStatus,F=this.data.filterStatus;if(S.forEach((function(e,r){r!==parseInt(t,10)&&(S[r].checkedIdx=S[r].initIndex,S[r].openDrawer=!1)})),F.forEach((function(e,t){F[t].openDrawer=!1})),1===c.valueList.length){"desc"===(y=f)&&"reduce"===v&&(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortPriceReduce",(0,i.pi)({user_id:(null===(r=this.properties.userInfo)||void 0===r?void 0:r.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",sortname:"新降价"},this.data.sorter[t])),"desc"===y&&"create"===v&&(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortCreateTime",(0,i.pi)({user_id:(null===(s=this.properties.userInfo)||void 0===s?void 0:s.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",sortname:"新发布"},this.data.sorter[t]));var k=this.data.sortField===v&&this.data.sortValue===y;this.setData({sortField:k?"":v,sortValue:k?"":y,sorterStatus:S,filterStatus:F,filterItemsIdx:null})}else 2===c.valueList.length&&(this.data.sortField!==m?y=f:(y=l[g=p?0:1].valueId,S[t].checkedIdx=g),"asc"===y&&"price"===v&&(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortPrice1to2",(0,i.pi)({user_id:(null===(o=this.properties.userInfo)||void 0===o?void 0:o.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",sortname:"价格升序"},this.data.sorter[t])),"desc"===y&&"price"===v&&(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortPrice2to1",(0,i.pi)({user_id:(null===(n=this.properties.userInfo)||void 0===n?void 0:n.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",sortname:"价格降序"},this.data.sorter[t])),this.setData({sortField:v,sortValue:y,sorterStatus:S,filterStatus:F,filterItemsIdx:null}));this.handleDrawer(!1),this.changeFilterSearch()},areaButtonClick:function(e,t){var r;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSearchChooseArea",(0,i.pi)({user_id:(null===(r=this.properties.userInfo)||void 0===r?void 0:r.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",name:"区域"},this.data.sorter[t]));var s=this.data.sorterStatus;s&&(s[t].openDrawer=!s[t].openDrawer);var o=this.data.filterStatus;s.forEach((function(e,r){parseInt(t,10)!==r&&(s[r].openDrawer=!1)})),o.forEach((function(e,t){o[t].openDrawer=!1})),this.setData({sorterStatus:s,filterStatus:o,filterItemsIdx:null,areaSortIdx:t}),this.handleDrawer(!!s[t].openDrawer,"AREA_DRAWER")},filterButtonClick:function(){var e;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilter",{user_id:(null===(e=this.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",name:"筛选"});var t=this,r=this.data.sorterStatus,i=this.data.filterStatus;r.forEach((function(e,t){r[t].openDrawer=!1})),i.forEach((function(e,t){i[t].openDrawer=!1})),this.setData({filterStatus:i,sorterStatus:r,filterItemsIdx:null}),this.handleDrawer(!1,"",(function(){t.setData({showDrawer:!0,drawerType:"FILTER_PANEL_DRAWER"})}))},handleFilterItemClick:function(e){var t,r=(e.currentTarget||{}).dataset||{},s=r.item,o=r.index,n=((s||{}).data,this.data.filterStatus),c=this.data.sorterStatus;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterCpvProperty",(0,i.pi)({user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",cpvNavWlTbCatId:(null==s?void 0:s.trackParams.cpvNavWlTbCatId)||"",pName:s.pname,pId:s.pid,propertyIndex:parseInt(o,10)+1},s)),this.data.tempData={cpvNavWlTbCatId:(null==s?void 0:s.trackParams.cpvNavWlTbCatId)||"",pName:s.pname,pId:s.pid,propertyIndex:parseInt(o,10)+1},n.forEach((function(e,t){t!==parseInt(o,10)&&(n[t].openDrawer=!1)})),c.forEach((function(e,t){c[t].openDrawer=!1})),n[o].openDrawer=!n[o].openDrawer,this.setData({filterDrawerData:n[o],filterItemsIdx:this.data.filterItemsIdx===o?null:o,sorterStatus:c,filterStatus:n}),this.handleDrawer(n[o].openDrawer,"FILTER_DRAWER")},handleFilterDrawerConfirm:function(e){var t=e.detail||{},r=t.checkedItems,i=void 0===r?[]:r,a=t.filterItemsIdx,s=t.tabCheckedItem,o=this.data.filterStatus,n=i.map((function(e){return e.vname})).join(","),c=i.map((function(e){return e.vid}));o[a]&&(o[a].vname=n||"",o[a].vids=c||"",o[a].openDrawer=!1);var u,h=s.pid,p=s.pvTermList,l=this.data.tabList;p.length>0?(u=l.findIndex((function(e){return e.pid===h})))>-1?l[u]=s:l.push(s):(u=l.findIndex((function(e){return e.pid===h})))>-1&&l.splice(u,1),this.setData({filterStatus:o,filterItemsIdx:null,tabList:l}),this.handleDrawer(!1),this.changeFilterSearch()},handleChoiceSortConfirm:function(e){var t,r,s,o,n,c=e.detail||{},u=c.checkedValue,h=c.checkedProp,p=c.choiceDrawerIdx,l=c.checkedIdx,d=this.data.sorterStatus,m=(null===(s=null===(r=null===(t=this.data.sorter[p])||void 0===t?void 0:t.data)||void 0===r?void 0:r.valueList)||void 0===s?void 0:s[l])||{};""===u&&""===h&&(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortTogether",(0,i.pi)({user_id:(null===(o=this.properties.userInfo)||void 0===o?void 0:o.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",sortname:"综合",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},m)),"desc"===u&&"modify"===h&&(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortModifyTime",(0,i.pi)({user_id:(null===(n=this.properties.userInfo)||void 0===n?void 0:n.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",sortname:"最近活跃",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},m)),(null==d?void 0:d[p])&&(d[p].checkedIdx=l>-1?l:0,d[p].openDrawer=!1),this.setData({sortField:h,sortValue:u,sorterStatus:d}),this.handleDrawer(!1),this.changeFilterSearch()},handleBannerClick:function(e){var t,r=((e.currentTarget||{}).dataset||{}).item.targetUrl;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkBanner",(0,i.pi)({user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},this.data.bannerData)),r&&(0,a.WO)(r)},handleBannerAppear:function(e){var t;(0,a.Ko)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultExpBanner",(0,i.pi)({user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},this.data.bannerData))},handleAreaCheckedConfirm:function(e){var t=(e||{}).detail||{},r=t.checkedItem,i=t.areaSortIdx,a=t.currentGps,s=t.setQuickArea,o=void 0!==s&&s,n=r||{},c=n.province,u=n.city,h=n.area,p=this.data.sorterStatus;p[i].openDrawer=!1,this.setData({divisionList:"全国"===c&&""===u&&""===h?[]:[r],divisionShowText:"全国"===c&&""===u&&""===h?"":h||u||c||"",customDistance:"",sorterStatus:p,customGps:a,setQuickArea:o}),this.handleDrawer(!1),this.changeFilterSearch()},handleFilterPanelConfirm:function(e){var t=e.detail,r=t.dataStr,i=t.division,a=i||{},s=a.province,o=a.city,n=a.area;i?this.setData({searchFilter:r,divisionList:"全国"===s&&""===o&&""===n?[]:[i],divisionShowText:"全国"===s&&""===o&&""===n?"":n||o||s||"",setQuickArea:!("全国"===s&&""===o&&""===n)}):this.setData({searchFilter:r}),this.changeFilterSearch()},handleClosePanelDrawer:function(){var e;this.handleDrawer(!1),(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkFilterConf",{user_id:(null===(e=this.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",sortname:"综合",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",propValueStr:JSON.stringify({searchFilter:this.data.searchFilter})})},handleSelectDistance:function(e){var t=e.detail,r=t.distance,i=t.gps,a=t.areaSortIdx,s=this.data.sorterStatus;s[a].openDrawer=!1,this.setData({sorterStatus:s,customDistance:r.value,divisionShowText:r.text,customGps:i,setQuickArea:!0}),this.handleDrawer(!1),r.value&&this.changeFilterSearch()},handleNeedLocation:function(e){var t,r,s,o,n=e.detail||{},c=n.checkedIdx,u=n.choiceDrawerIdx,h=(null===(r=null===(t=this.data.sorter[u])||void 0===t?void 0:t.data)||void 0===r?void 0:r.valueList[c])||{};(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkSortDist",(0,i.pi)({user_id:(null===(s=this.properties.userInfo)||void 0===s?void 0:s.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",sortname:"离我最近",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},h)),(0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkGetGPS",(0,i.pi)({user_id:(null===(o=this.properties.userInfo)||void 0===o?void 0:o.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},h));var p=this;(0,a.Yf)({type:"wgs84",success:function(t){var r=t.latitude,i=t.longitude;r&&i?p.getCityByGps(r,i,(function(){p.handleChoiceSortConfirm(e)})):p.handleChoiceSortConfirm(e)},fail:function(e){(e||{}).errMsg.indexOf("fail auth deny")>-1?p.openLocationPop():p.handleChoiceSortConfirm(e),(0,a.CF)("GPS定位更新失败")}})},handleAreaFilterSearchGoodsNumber:function(e){var t=e.detail,r=t.checkedItem,i=t.currentGps,a=r||{},s=a.province,o=a.city,n=a.area,c={extraFilterValue:JSON.stringify({divisionList:"全国"===s&&""===o&&""===n?[]:[r],excludeMultiPlacesSellers:0}),customDistance:"",customGps:i};this.fetchSearchResultDataNumber(c)},handleDistanceClickSearchGoodsNumber:function(e){var t=e.detail,r=t.distance,i=t.gps,a={customDistance:r.value,customGps:i};this.fetchSearchResultDataNumber(a)},handleDrawer:function(e,t,r){var s;e&&this.setData({intoViewId:"filterbar",scrollAnimation:!0}),(this.data.showDrawer&&e||!e)&&"FILTER_DRAWER"===this.data.drawerType&&((0,a.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkTopFilterClose",(0,i.pi)({user_id:(null===(s=this.properties.userInfo)||void 0===s?void 0:s.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||""},this.data.tempData)),this.data.tempData={}),this.setData({showDrawer:e,drawerType:e&&t||"",showFeedsMask:e},(function(){r&&r()})),this.triggerEvent("lockPageChange",{lock:e})},handleMaskClick:function(){var e=this;this.handleDrawer(!1,"",(function(){var t=e.data.sorterStatus,r=e.data.filterStatus;t.forEach((function(e,r){t[r].openDrawer=!1})),r.forEach((function(e,t){r[t].openDrawer=!1})),e.setData({sorterStatus:t,filterStatus:r,filterItemsIdx:null})}))},handleOpenAuthClick:function(){var e=this;wx.openSetting({complete:function(t){(t||{}).authSetting["scope.userLocation"]&&(e.initGps(),e.fetchAreaData()),e.setData({showLocationPop:!1})}})},handleCloseLocationPop:function(){this.setData({showLocationPop:!1})},openLocationPop:function(){this.setData({showLocationPop:!0})},handleBarScroll:function(e){this.setData({showfilterBarBackground:e.detail.isFixed})},handleFilterItemAppear:function(e){var t,r=(e.currentTarget||{}).dataset||{},s=r.item,o=r.index;(0,a.Ko)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultExpFilterCpvProperty",(0,i.pi)({user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:this.properties.query||"",keyword:this.properties.query||"",search_from_page:this.properties.searchFrom||"",searchReqFromActivatePagePart:this.properties.searchReqFromActivatePagePart||"",cpvNavWlTbCatId:s.trackParams.cpvNavWlTbCatId||"",pName:s.pname,pId:s.pid,propertyIndex:parseInt(o,10)+1},s))},handleItemClick:function(e){this.triggerEvent("itemClick",e.detail)},handleAddRobot:function(){var e,t;(0,a.ki)("/idleFishWechatMiniProgram.wechat_assiant.serach_nodate"),(null===(e=this.properties.robotHelperData)||void 0===e?void 0:e.jumpUrl)&&(0,a.WO)(null===(t=this.properties.robotHelperData)||void 0===t?void 0:t.jumpUrl)},onRobotHelperAppear:function(){(0,a.Ko)("/idleFishWechatMiniProgram.wechat_assiant.serach_add_assiant")}}})}},function(e){e.O(0,[9986,2993],(function(){return"KBrD",e(e.s="KBrD")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/result/index.js'});require("sub-package-search/pages/search/components/result/index.js");$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-content'])
Z([3,'handleHistoryTagsAppear'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'historyTags']],[3,'length']],[1,0]])
Z([[7],[3,'showMoreIcon']])
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'guessData']],[3,'keywords']])
Z([3,'*this'])
Z([3,'handleGuessTagKeywordsClick'])
Z([3,'guess-tag-item'])
Z([[7],[3,'item']])
Z([3,'handleGuessTagAppear'])
Z([[7],[3,'idx']])
Z(z[11])
Z(z[2])
Z([[7],[3,'showConfirmDeleteDrawer']])
Z([3,'1000'])
Z([3,'hanleCloseDrawer'])
Z([3,'close-button'])
Z([1,48])
Z([3,'https://gw.alicdn.com/imgextra/i3/O1CN01kRmlFd1tBJ0nrx4kb_!!6000000005863-2-tps-72-72.png'])
Z(z[20])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./sub-package-search/pages/search/components/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var eDD=_n('view')
_rz(z,eDD,'class',0,e,s,gg)
var bED=_mz(z,'appear',['bind:appear',1,'noRepeat',1],[],e,s,gg)
var oFD=_v()
_(bED,oFD)
if(_oz(z,3,e,s,gg)){oFD.wxVkey=1
var xGD=_v()
_(oFD,xGD)
if(_oz(z,4,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
}
oFD.wxXCkey=1
_(eDD,bED)
var oHD=_v()
_(eDD,oHD)
var fID=function(hKD,cJD,oLD,gg){
var oND=_mz(z,'view',['bind:tap',9,'class',1,'data-item',2],[],hKD,cJD,gg)
var lOD=_mz(z,'appear',['bind:appear',12,'data-index',1,'data-item',2,'noRepeat',3],[],hKD,cJD,gg)
_(oND,lOD)
_(oLD,oND)
return oLD
}
oHD.wxXCkey=4
_2z(z,7,fID,e,s,gg,oHD,'item','idx','*this')
_(r,eDD)
var aPD=_mz(z,'drawer',['visible',16,'zindex',1],[],e,s,gg)
var tQD=_mz(z,'fish-image',['bind:tap',18,'class',1,'height',2,'src',3,'width',4],[],e,s,gg)
_(aPD,tQD)
_(r,aPD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/search/index.wxml'] = [$gwx0_XC_6, './sub-package-search/pages/search/components/search/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/search/index.wxml'] = $gwx0_XC_6( './sub-package-search/pages/search/components/search/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/search/index.js";define("sub-package-search/pages/search/components/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5127],{fz2s:function(e,t,r){var i=r("3+UJ"),a=r("kLiV");Component({properties:{historyTags:{type:Array,value:[]},showConfirmDeleteDrawer:{type:Boolean,value:!1},searchBucketId:{type:String,value:""},userInfo:{type:Object,value:{}}},data:{showMoreIcon:!1,showMoreTag:!1,historyLines:1,historyClosedShowTags:[],historyOpenedShowTags:[],guessData:{},enterTime:0},observers:{historyTags:function(e){this.updateHistoryTag()}},lifetimes:{created:function(){this.fetchGuessData();var e=wx.getStorageSync("search-history")||"[]";this.setData({historyTags:JSON.parse(e)||[]})},attached:function(){var e=parseInt(""+(new Date).getTime()/1e3,10);this.setData({enterTime:e})},detached:function(){var e,t=parseInt(""+(new Date).getTime()/1e3,10)-this.data.enterTime;(0,i.DR)("/idleFishWechatMiniProgram.pageHome.wxMini_SearchActStay",{stay_time:t,loginStatus:"success"===(null===(e=this.properties.userInfo)||void 0===e?void 0:e.loginResult)})}},methods:{updateHistoryTag:function(){var e=this,t=i.fx.getNavigationInfoSync().screenWidth;this.createSelectorQuery().selectAll(".history-tag-item-hidden").boundingClientRect((function(r){var i=[],a=[],s=[];r.forEach((function(e){var t=e||{},r=t.top,o=(t.dataset||{}).item;i.includes(r)||i.push(r),i.length<=3&&a.push({item:o}),i.length<=5&&s.push({item:o,rect:e})})),i.length>3&&a.pop(),(i.length>5||5===i.length&&t-s[s.length-1].rect.right<=2*s[s.length-1].rect.height)&&s.pop(),e.setData({historyClosedShowTags:a,historyOpenedShowTags:s,showMoreIcon:i.length>3})})).exec()},fetchGuessData:function(){var e=this;(0,i.Up)({api:"mtop.taobao.idlemtopsearch.wx.item.search.activate",v:"1.0",data:{bizFrom:"home",searchReqFromPage:"xyMiniHome",type:0}}).then((function(t){if(t.data){var r=(0,a.t)(t.data);e.setData({guessData:r}),(t.data.bucketId||0===t.data.bucketId)&&e.triggerEvent("updateSearchBucketId",{searchBucketId:""+t.data.bucketId})}})).catch((function(e){}))},switchShowStatus:function(){this.setData({showMoreTag:!this.data.showMoreTag})},handleHistoryTagClick:function(e){var t,r=((e.currentTarget||{}).dataset||{}).item.item.text;(0,i.ki)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActClkHistoryItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:r,keyword:r}),this.triggerEvent("searchToResult",{text:r,searchReqFromActivatePagePart:"historyItem"})},handleGuessTagKeywordsClick:function(e){var t,r=(((e.currentTarget||{}).dataset||{}).item||{}).text;(0,i.ki)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActClkRecommendItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:r,keyword:r}),this.triggerEvent("searchToResult",{text:r,searchReqFromActivatePagePart:"recommendItem"})},handleGuessTagHotWordsClick:function(e){},clearHistory:function(){this.triggerEvent("clearHistory")},refreshGuess:function(){this.fetchGuessData()},handleHistoryTagsAppear:function(){var e;(0,i.Ko)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActExpHistoryItem",{HistoryWord:this.properties.historyTags.map((function(e){return e.text})).join(","),user_id:(null===(e=this.properties.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.properties.searchBucketId||""})},handleGuessTagsAppear:function(){},openConfirmDrawer:function(){this.triggerEvent("openDrawer",{})},hanleCloseDrawer:function(){this.triggerEvent("closeDrawer",{})},handleCofirmDeleteClick:function(){this.clearHistory()},handleGuessTagAppear:function(e){var t,r=(e.currentTarget||{}).dataset||{},a=r.index,s=r.item;(0,i.Ko)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActExpRecommendItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",RecommendWord:s.text||"",RecommendIndex:parseInt(a,10)+1})}}})}},function(e){e.O(0,[9986,2993,6019],(function(){return"fz2s",e(e.s="fz2s")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/search/index.js'});require("sub-package-search/pages/search/components/search/index.js");$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'suggestList']])
Z([3,'*this'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'query']],[[6],[[7],[3,'item']],[3,'preQuery']]],[[6],[[7],[3,'item']],[3,'postQuery']]])
Z([3,'handleSuggestClick'])
Z([3,'suggest-item-wrap'])
Z([[7],[3,'item']])
Z([3,'handleSuggestListAppear'])
Z([[7],[3,'idx']])
Z(z[7])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./sub-package-search/pages/search/components/suggest/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var bSD=_v()
_(r,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_v()
_(fWD,hYD)
if(_oz(z,4,oVD,xUD,gg)){hYD.wxVkey=1
var oZD=_mz(z,'view',['bind:tap',5,'class',1,'data-item',2],[],oVD,xUD,gg)
var c1D=_mz(z,'appear',['bind:appear',8,'data-index',1,'data-item',2,'noRepeat',3],[],oVD,xUD,gg)
_(oZD,c1D)
_(hYD,oZD)
}
hYD.wxXCkey=1
hYD.wxXCkey=3
return fWD
}
bSD.wxXCkey=4
_2z(z,2,oTD,e,s,gg,bSD,'item','idx','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/components/suggest/index.wxml'] = [$gwx0_XC_7, './sub-package-search/pages/search/components/suggest/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/components/suggest/index.wxml'] = $gwx0_XC_7( './sub-package-search/pages/search/components/suggest/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/components/suggest/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/components/suggest/index.js";define("sub-package-search/pages/search/components/suggest/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2408],{"RI2+":function(e,t,i){var a=i("3+UJ"),r=i("kLiV");Component({properties:{query:{type:String,value:""},searchBucketId:{type:String,value:""},userInfo:{type:Object,value:{}}},data:{suggestList:[],enterTime:0},observers:{query:function(e){this.fetchSuggestData(e)}},lifetimes:{attached:function(){var e=parseInt(""+(new Date).getTime()/1e3,10);this.setData({enterTime:e})},detached:function(){var e,t=parseInt(""+(new Date).getTime()/1e3,10)-this.data.enterTime;(0,a.DR)("/idleFishWechatMiniProgram.pageHome.wxMini_SearchActStay",{stay_time:t,loginStatus:"success"===(null===(e=this.properties.userInfo)||void 0===e?void 0:e.loginResult)})}},methods:{fetchSuggestData:function(e){var t=this;(0,a.Up)({api:"mtop.taobao.idlemtopsearch.wx.search.suggest",v:"1.0",data:{inputWords:e,searchReqFromPage:"xyMiniHome"}}).then((function(i){if(i.data){var a=i.data.items,s=(0,r.Z)(a,e);t.setData({suggestList:s}),(i.data.bucketId||0===i.data.bucketId)&&t.triggerEvent("updateSearchBucketId",{searchBucketId:""+i.data.bucketId})}})).catch((function(e){}))},handleSuggestClick:function(e){var t,i=(((e.currentTarget||{}).dataset||{}).item||{}).suggest;(0,a.ki)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActClkTipItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",query:i,keyword:i}),this.triggerEvent("suggestToResult",{suggest:i})},handleSuggestListAppear:function(e){var t,i=(e.currentTarget||{}).dataset||{},r=i.item,s=i.index;(0,a.Ko)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActExpTipItem",{user_id:(null===(t=this.properties.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.properties.searchBucketId||"",TipWord:r.suggest,TipIndex:parseInt(s,10)+1})}}})}},function(e){e.O(0,[9986,2993,6019],(function(){return"RI2+",e(e.s="RI2+")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-search/pages/search/components/suggest/index.js'});require("sub-package-search/pages/search/components/suggest/index.js");$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'pageOverflowHidden']],[1,'return'],[1,'']])
Z([a,[3,'width: 750rpx;'],[[2,'?:'],[[2,'==='],[[7],[3,'pageStatus']],[1,'result']],[1,'background-image: linear-gradient(179deg, #E9EBF5 1%, #FFFCF0 20%, #F5F5F5 30%, #FFFFFF 45%);height:100vh;'],[1,'height: 100vh;']]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pageStatus']],[1,'result']],[1,''],[1,'#fff']])
Z([1,false])
Z([3,'header'])
Z([3,'handleInputClick'])
Z([3,'input-wrap'])
Z([1,true])
Z(z[3])
Z([a,[3,'width:'],[[7],[3,'searchBoxWidth']],[3,'rpx;']])
Z([[2,'!=='],[[7],[3,'pageStatus']],[1,'result']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'query']],[1,'']],[[2,'==='],[[7],[3,'pageStatus']],[1,'sug']]])
Z(z[11])
Z([[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,'result']],[[7],[3,'query']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,'search']],[[2,'!=='],[[7],[3,'networkType']],[1,'none']]])
Z([3,'clearHistory'])
Z([3,'closeConfirmDrawer'])
Z([3,'openConfirmDrawer'])
Z([3,'searchToResult'])
Z([3,'handleUpdateSearchBucketId'])
Z([[7],[3,'historyTags']])
Z([[7],[3,'searchBucketId']])
Z([[7],[3,'showConfirmDeleteDrawer']])
Z([[7],[3,'userInfo']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,'sug']],[[2,'!=='],[[7],[3,'networkType']],[1,'none']]])
Z([3,'suggestToResult'])
Z(z[19])
Z([[7],[3,'query']])
Z(z[21])
Z(z[23])
Z([[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,'result']],[[2,'!=='],[[7],[3,'networkType']],[1,'none']]])
Z([[7],[3,'activeSearch']])
Z([3,'handleItemClick'])
Z([3,'handleLockPageChange'])
Z(z[19])
Z([[7],[3,'forceUseInputKeyword']])
Z([[7],[3,'forceUseTppRepair']])
Z([[7],[3,'fromCombo']])
Z([[7],[3,'fromKits']])
Z([[7],[3,'fromLeaf']])
Z(z[27])
Z([[7],[3,'resultHeight']])
Z([[7],[3,'robotHelperData']])
Z(z[21])
Z([[7],[3,'searchFrom']])
Z([[7],[3,'searchReqFromActivatePagePart']])
Z([[7],[3,'shadeBucketNum']])
Z([[7],[3,'shadeRn']])
Z([[7],[3,'source']])
Z([[7],[3,'suggestBucketNum']])
Z([[7],[3,'suggestRn']])
Z([[7],[3,'supportFlexFilter']])
Z([[7],[3,'totalBarHeight']])
Z(z[23])
Z([[2,'==='],[[7],[3,'networkType']],[1,'none']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./sub-package-search/pages/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
var l3D=_mz(z,'view',['catchtouchmove',0,'style',1],[],e,s,gg)
var o8D=_mz(z,'navbar',['backgroundColor',2,'showBackIcon',1,'slotName',2],[],e,s,gg)
var x9D=_mz(z,'scroll-view',['enableFlex',-1,'catch:tap',5,'class',1,'scrollX',2,'scrollY',3,'style',4],[],e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,10,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,11,e,s,gg)){fAE.wxVkey=1
}
var cBE=_v()
_(x9D,cBE)
if(_oz(z,12,e,s,gg)){cBE.wxVkey=1
}
var hCE=_v()
_(x9D,hCE)
if(_oz(z,13,e,s,gg)){hCE.wxVkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
cBE.wxXCkey=1
hCE.wxXCkey=1
_(o8D,x9D)
_(l3D,o8D)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,14,e,s,gg)){a4D.wxVkey=1
var oDE=_mz(z,'search',['bind:clearHistory',15,'bind:closeDrawer',1,'bind:openDrawer',2,'bind:searchToResult',3,'bind:updateSearchBucketId',4,'historyTags',5,'searchBucketId',6,'showConfirmDeleteDrawer',7,'userInfo',8],[],e,s,gg)
_(a4D,oDE)
}
var t5D=_v()
_(l3D,t5D)
if(_oz(z,24,e,s,gg)){t5D.wxVkey=1
var cEE=_mz(z,'suggest',['bind:suggestToResult',25,'bind:updateSearchBucketId',1,'query',2,'searchBucketId',3,'userInfo',4],[],e,s,gg)
_(t5D,cEE)
}
var e6D=_v()
_(l3D,e6D)
if(_oz(z,30,e,s,gg)){e6D.wxVkey=1
var oFE=_mz(z,'result',['activeSearch',31,'bind:itemClick',1,'bind:lockPageChange',2,'bind:updateSearchBucketId',3,'forceUseInputKeyword',4,'forceUseTppRepair',5,'fromCombo',6,'fromKits',7,'fromLeaf',8,'query',9,'resultHeight',10,'robotHelperData',11,'searchBucketId',12,'searchFrom',13,'searchReqFromActivatePagePart',14,'shadeBucketNum',15,'shadeRn',16,'source',17,'suggestBucketNum',18,'suggestRn',19,'supportFlexFilter',20,'totalBarHeight',21,'userInfo',22],[],e,s,gg)
_(e6D,oFE)
}
var b7D=_v()
_(l3D,b7D)
if(_oz(z,54,e,s,gg)){b7D.wxVkey=1
}
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
e6D.wxXCkey=3
b7D.wxXCkey=1
_(r,l3D)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-search/pages/search/index.wxml'] = [$gwx0_XC_8, './sub-package-search/pages/search/index.wxml'];else __wxAppCode__['sub-package-search/pages/search/index.wxml'] = $gwx0_XC_8( './sub-package-search/pages/search/index.wxml' );
	;__wxRoute = "sub-package-search/pages/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-search/pages/search/index.js";define("sub-package-search/pages/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[5483],{ytIN:function(t,e,a){var r=a("BDsD"),i=a("3+UJ");Page({data:{query:"",placeholder:"",pageStatus:"search",searchFrom:"",searchReqFromActivatePagePart:"",historyTags:[],totalBarHeight:0,pageOverflowHidden:!1,showConfirmDeleteDrawer:!1,searchBoxWidth:456,searchBucketId:"",userInfo:{},networkType:"",robotHelperData:{}},onShow:function(){var t=this;this.initUserData(),wx.getNetworkType().then((function(e){var a=(e||{}).networkType;t.setData({networkType:a})})),this.initRobotHelperData()},onLoad:function(){var t,e,a,r,s,o,n,h,u,c,d,l=i.OB.systemInfo,g=l.statusBarHeight+("android"===l.platform?48:44),p=this,v=getApp();this._app=v,i.tO.get(i.pi,!1).then((function(t){if(t){var e=t.id;p.setData({searchBucketId:e})}})).catch((function(){}));var f=wx.getMenuButtonBoundingClientRect();if((Array.isArray(f)&&f.length>0||!Array.isArray(f)&&f)&&l.screenWidth>0){var m=750/l.screenWidth,y=f.left*m-108;this.setData({searchBoxWidth:y})}this.setData({totalBarHeight:g});var D=getCurrentPages(),S=D[D.length-1],k=(null===(t=null==S?void 0:S.options)||void 0===t?void 0:t.source)||"",w="true"===(null===(e=null==S?void 0:S.options)||void 0===e?void 0:e.activeSearch),q="true"===(null===(a=null==S?void 0:S.options)||void 0===a?void 0:a.fromCombo),R="true"===(null===(r=null==S?void 0:S.options)||void 0===r?void 0:r.forceUseInputKeyword),I="true"===(null===(s=null==S?void 0:S.options)||void 0===s?void 0:s.forceUseTppRepair),B=Number((null===(o=null==S?void 0:S.options)||void 0===o?void 0:o.suggestBucketNum)||-1),P=(null===(n=null==S?void 0:S.options)||void 0===n?void 0:n.suggestRn)||"",A=Number((null===(h=null==S?void 0:S.options)||void 0===h?void 0:h.shadeBucketNum)||-1),F=(null===(u=null==S?void 0:S.options)||void 0===u?void 0:u.shadeRn)||"",x="true"===(null===(c=null==S?void 0:S.options)||void 0===c?void 0:c.fromKits),C="true"===(null===(d=null==S?void 0:S.options)||void 0===d?void 0:d.fromLeaf),T=decodeURIComponent(S.options.placeholder||""),_=decodeURIComponent(S.options.keyword||""),b=S.options.searchReqFromPage||"",H=wx.getStorageSync("search-history")||"[]";this.setData({source:k,activeSearch:w,fromCombo:q,forceUseInputKeyword:R,forceUseTppRepair:I,supportFlexFilter:!0,suggestBucketNum:B,suggestRn:P,shadeBucketNum:A,shadeRn:F,fromKits:x,fromLeaf:C,placeholder:T?decodeURIComponent(T):"",query:_,pageStatus:_?"result":"search",searchFrom:_?b:""}),_||(0,i.Ko)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchAct",{loginStatus:"success"===this.data.userInfo.loginResult});try{var N=JSON.parse(H);this.setData({historyTags:N})}catch(t){this.setData({historyTags:[]})}},onReady:function(){},initUserData:function(){var t=i.EA.$getUserInfo();this.setData({userInfo:t})},handleInput:function(t){var e=(t.detail||{}).value,a=e.trim();this.setData({query:e}),"search"===this.data.pageStatus&&a&&this.setData({pageStatus:"sug"}),"sug"===this.data.pageStatus&&""===a&&this.setData({pageStatus:"search",suggestList:[]})},handleConfirm:function(t){var e,a;""===this.data.query?((0,i.ki)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActClkShade",{user_id:(null===(e=this.data.userInfo)||void 0===e?void 0:e.munb)||"",bucket_id:this.data.searchBucketId||"",ShadeWord:this.data.placeholder||"",query:this.data.query,keyword:this.data.query}),this.setData({searchReqFromActivatePagePart:"shadeWord"})):((0,i.ki)("/idleFishWechatMiniProgram.pageSearchAct.wxMini_pageSearchActClkInitiativeSearch",{user_id:(null===(a=this.data.userInfo)||void 0===a?void 0:a.munb)||"",bucket_id:this.data.searchBucketId||"",query:this.data.query,keyword:this.data.query}),this.setData({searchReqFromActivatePagePart:"searchButton"}));var r=""!==this.data.query?this.data.query:this.data.placeholder;r.trim()&&this.toResult(r,"xySearchAct")},searchToResult:function(t){var e=t.detail,a=e.text,r=e.searchReqFromActivatePagePart;this.setData({searchReqFromActivatePagePart:r}),this.toResult(a,"xySearchAct")},suggestToResult:function(t){var e=t.detail.suggest;this.setData({searchReqFromActivatePagePart:"tipItem"}),this.toResult(e,"xySearchAct")},toResult:function(t,e){var a=t.trim();a&&(this.addHistory(a),this.setData({query:a,pageStatus:"result",searchFrom:e||""}))},goBackSugStatus:function(){this.setData({query:this.data.query,pageStatus:"sug"})},goBackSearchStatus:function(){this.setData({query:"",pageStatus:"search"})},handleBackClick:function(){var t;"result"===this.data.pageStatus?((0,i.ki)("/idleFishWechatMiniProgram.pageSearchResult.wxMini_pageSearchResultClkBack",{user_id:(null===(t=this.data.userInfo)||void 0===t?void 0:t.munb)||"",bucket_id:this.data.searchBucketId||"",query:this.data.query||"",keyword:this.data.query||"",search_from_page:this.data.searchFrom,searchReqFromActivatePagePart:this.data.searchReqFromActivatePagePart}),this.setData({query:"",pageStatus:"search",searchFrom:"",searchReqFromActivatePagePart:""})):wx.navigateBack()},addHistory:function(t){if(t.trim()){var e,a=this.data.historyTags||[],i=a.findIndex((function(e){return e.text===t}));i>=0&&a.splice(i,1),e=(0,r.ev)([{text:t}],a,!0),wx.setStorageSync("search-history",JSON.stringify(e)),this.setData({historyTags:e})}},clearHistory:function(){var t=this;wx.removeStorageSync("search-history"),(0,i.CF)("清除历史记录成功"),this.setData({historyTags:[]},(function(){t.setData({showConfirmDeleteDrawer:!1})}))},handleLockPageChange:function(t){var e=t.detail.lock;this.setData({pageOverflowHidden:e})},handleInputClick:function(){"result"===this.data.pageStatus&&this.setData({query:this.data.query,pageStatus:"sug"})},closeConfirmDrawer:function(){this.setData({showConfirmDeleteDrawer:!1})},openConfirmDrawer:function(){this.setData({showConfirmDeleteDrawer:!0})},handleUpdateSearchBucketId:function(t){this.setData({searchBucketId:t.detail.searchBucketId||""}),i.tO.set(i.pi,{id:t.detail.searchBucketId||""},!1)},handlePageRefresh:function(){var t=this;this.setData({query:"",placeholder:"",pageStatus:"search",searchFrom:"",searchReqFromActivatePagePart:"",historyTags:[],totalBarHeight:0,pageOverflowHidden:!1,showConfirmDeleteDrawer:!1,searchBoxWidth:456,searchBucketId:"",userInfo:{},networkType:""},(function(){t.onShow(),t.onLoad()}))},handleItemClick:function(t){(0,i.BO)(t.detail)},initRobotHelperData:function(){var t=this;(0,i.ed)(110).then((function(e){t.setData({robotHelperData:e})}))}})}},function(t){t.O(0,[9986,2993],(function(){return"ytIN",t(t.s="ytIN")})),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-search/pages/search/index.js'});require("sub-package-search/pages/search/index.js");