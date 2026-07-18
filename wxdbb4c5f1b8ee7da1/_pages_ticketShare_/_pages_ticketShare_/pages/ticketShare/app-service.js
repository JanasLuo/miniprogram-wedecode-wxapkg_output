var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/ticketShare/index.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{"yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/ticketShare/index.wxml"]=["./footer.wxml","./tpl/ad-banner.wxml","./tpl/deal.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx32 || [];
__WXML_GLOBAL__.ops_set.$gwx32=z;
__WXML_GLOBAL__.ops_init.$gwx32=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx32();$gwx32_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx32_XC_0 || [];
function gz$gwx32_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showInfo']])
Z([3,'out-container'])
Z([3,'panel show-panel'])
Z([3,'first-panel'])
Z([3,'show-content'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'order']],[3,'migrateStatus']],[1,2]],[[2,'==='],[[6],[[7],[3,'order']],[3,'migrateStatus']],[1,1]]])
Z([[6],[[7],[3,'order']],[3,'movieEggsDesc']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,9]],[[7],[3,'cinema']]],[[6],[[7],[3,'cinema']],[3,'machine']]],[[6],[[6],[[7],[3,'cinema']],[3,'machine']],[3,'newTakeTips']]])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,6]],[[2,'!='],[[6],[[7],[3,'order']],[3,'uniqueStatus']],[1,0]]])
Z([a,[3,'order-info '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'status']],[1,2]],[[2,'=='],[[6],[[7],[3,'order']],[3,'exchangeStatus']],[1,1]]],[1,'filter-gray has-border'],[1,'']]])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'order']],[3,'status']],[1,2]],[[2,'==='],[[6],[[7],[3,'order']],[3,'status']],[1,1]]],[[2,'=='],[[6],[[7],[3,'order']],[3,'exchangeStatus']],[1,1]]])
Z([[6],[[7],[3,'order']],[3,'codeList']])
Z([[6],[[7],[3,'order']],[3,'qrcode']])
Z([[10],[[7],[3,'AdBanner']]])
Z([3,'ad-banner'])
Z([3,'goods-item'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'emanGoods']],[3,'length']]]])
Z([3,'goods-list'])
Z([3,'width: 100%'])
Z([[7],[3,'toEmanWithAPI']])
Z([3,'item'])
Z([[7],[3,'emanGoods']])
Z([[7],[3,'index']])
Z([3,'navToEman'])
Z(z[15])
Z([3,'b_nx0wm28s'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[8],'item',[[7],[3,'item']]])
Z(z[15])
Z(z[20])
Z(z[21])
Z(z[22])
Z([[7],[3,'emanAppId']])
Z([3,'empty'])
Z(z[15])
Z(z[25])
Z([3,'navigate'])
Z(z[26])
Z([3,'miniProgram'])
Z([[7],[3,'enVersion']])
Z(z[27])
Z(z[15])
Z([[9],[[9],[[9],[[9],[[9],[[8],'showingAllDealList',[[7],[3,'showingAllDealList']]],[[8],'dealList',[[7],[3,'dealList']]]],[[8],'cinemaId',[[6],[[7],[3,'order']],[3,'cinemaId']]]],[[8],'allDealListLen',[[6],[[7],[3,'allDealList']],[3,'length']]]],[[8],'dealClickBid',[1,'b_movie_kfsud7hd_mc']]],[[8],'refer_page',[1,'pages/order/order']]])
Z([3,'deal-list'])
Z([[7],[3,'showingRecommendSnack']])
Z([[6],[[7],[3,'bonusData']],[3,'hasBonus']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'showTicketDialog']],[1,1]],[[2,'!'],[[7],[3,'noTicketDialog']]]])
Z([[7],[3,'orderExpired']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showNetError']],[[2,'!'],[[7],[3,'orderExpired']]]],[[2,'!'],[[7],[3,'showInfo']]]])
Z([[7],[3,'previewShareCard']])
Z([3,'cancelPreviewCard'])
Z([3,'doNotMove'])
Z([3,'preview-card-container'])
Z([3,'b_movie_59v6sfdi_mv'])
Z(z[51])
Z([3,'card'])
Z([[7],[3,'recordUrl']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx32_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx32_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx32_XC_0=true;
var x=['./pages/ticketShare/index.wxml','../../tpl/deal.wxml','../../tpl/ad-banner.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["goods-item"]=function(e,s,r,gg){
var z=gz$gwx32_XC_0_1()
var b=x[0]+':goods-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/ticketShare/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx32_XC_0_1()
var oB=e_[x[0]].i
var xC=e_[x[0]].j
_ai(oB,x[1],e_,x[0],1,1)
_ai(oB,x[2],e_,x[0],1,36)
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',1,e,s,gg)
var eN=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var xQ=_n('view')
_rz(z,xQ,'class',4,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,5,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,6,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(eN,xQ)
var bO=_v()
_(eN,bO)
if(_oz(z,7,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,8,e,s,gg)){oP.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',9,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,10,e,s,gg)){hU.wxVkey=1
}
var oV=_n('view')
var cW=_v()
_(oV,cW)
if(_oz(z,11,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,12,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(cT,oV)
hU.wxXCkey=1
_(oP,cT)
}
bO.wxXCkey=1
oP.wxXCkey=1
_(cI,eN)
var lY=_v()
_(cI,lY)
var aZ=_oz(z,14,e,s,gg)
var t1=_gd(x[0],aZ,e_,d_)
if(t1){
var e2=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[0],1,2187)
var oJ=_v()
_(cI,oJ)
if(_oz(z,16,e,s,gg)){oJ.wxVkey=1
var b3=_mz(z,'scroll-view',['scrollX',-1,'class',17,'style',1],[],e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,19,e,s,gg)){o4.wxVkey=1
var x5=_v()
_(o4,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['catchtap',23,'class',1,'data-nav',2,'data-url',3],[],c8,f7,gg)
var oBB=_v()
_(cAB,oBB)
var lCB=_oz(z,28,c8,f7,gg)
var aDB=_gd(x[0],lCB,e_,d_)
if(aDB){
var tEB=_1z(z,27,c8,f7,gg) || {}
var cur_globalf=gg.f
oBB.wxXCkey=3
aDB(tEB,tEB,oBB,gg)
gg.f=cur_globalf
}
else _w(lCB,x[0],1,3523)
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,21,o6,e,s,gg,x5,'item','index','{{index}}')
}
else{o4.wxVkey=2
var eFB=_v()
_(o4,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_mz(z,'navigator',['appId',32,'catchtap',1,'class',2,'data-val_bid',3,'openType',4,'path',5,'target',6,'version',7],[],xIB,oHB,gg)
var hMB=_v()
_(cLB,hMB)
var oNB=_oz(z,41,xIB,oHB,gg)
var cOB=_gd(x[0],oNB,e_,d_)
if(cOB){
var oPB=_1z(z,40,xIB,oHB,gg) || {}
var cur_globalf=gg.f
hMB.wxXCkey=3
cOB(oPB,oPB,hMB,gg)
gg.f=cur_globalf
}
else _w(oNB,x[0],1,3849)
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=2
_2z(z,30,bGB,e,s,gg,eFB,'item','index','{{index}}')
}
o4.wxXCkey=1
_(oJ,b3)
}
var lQB=_v()
_(cI,lQB)
var aRB=_oz(z,43,e,s,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],1,3943)
var lK=_v()
_(cI,lK)
if(_oz(z,44,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,45,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(cI,tM)
if(_oz(z,46,e,s,gg)){tM.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(oD,cI)
}
var fE=_v()
_(r,fE)
if(_oz(z,47,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(r,cF)
if(_oz(z,48,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(r,hG)
if(_oz(z,49,e,s,gg)){hG.wxVkey=1
var bUB=_mz(z,'view',['bindtap',50,'catchtouchmove',1,'class',2,'data-val_bid',3],[],e,s,gg)
var oVB=_mz(z,'view',['catchtap',54,'class',1],[],e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,56,e,s,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
_(bUB,oVB)
_(hG,bUB)
}
var oH=_v()
_(r,oH)
if(_oz(z,57,e,s,gg)){oH.wxVkey=1
var oXB=_mz(z,'yoda-slider',['bind:sliderEvent',58,'id',1,'title',2],[],e,s,gg)
_(oH,oXB)
}
_ic(x[3],e_,x[0],e,s,r,gg);
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
oB.pop()
oB.pop()
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx32_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx32_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ticketShare/index.wxml'] = [$gwx32_XC_0, './pages/ticketShare/index.wxml'];else __wxAppCode__['pages/ticketShare/index.wxml'] = $gwx32_XC_0( './pages/ticketShare/index.wxml' );
	;__wxRoute = "pages/ticketShare/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/ticketShare/index.js";define("pages/ticketShare/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e){if(Array.isArray(e)){for(var t=0,a=Array(e.length);t<e.length;t++)a[t]=e[t];return a}return Array.from(e)}function a(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function n(r,o){try{var i=t[r](o),s=i.value}catch(e){return void a(e)}if(!i.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},r=require("../../scripts/movie"),o=e(require("../../scripts/md5")),i=e(require("../../constant/share-card")),s=require("../../scripts/utils"),d=getApp(),c=require("../../tpl/deal"),u=require("../../tpl/ad-banner"),l=i.default.DOMAIN,h=!1,p=null,m=null;d.MoviePage({val_cid:"c_movie_5touif9s",data:{timestamp:"",controlStatus:"play-ready",nickName:"",avatarUrl:"",previewShareCard:!1,cardId:"",authorId:"",imgCover:"",content:"",recordUrl:"",isShareModal:!1,bonusShareModalShow:!1,bonusModalShow:!1,isAfterOrderBonus:!1,migrateExplain:{hide:!0,content:[]},abnormalStatusMap:{6:{title:"正在出票...",icon:"https://s0.pipi.cn/wxapp/images/order/ticket-wait-box.png"},7:{title:"出票失败",icon:"https://s0.pipi.cn/wxapp/images/order/ticket-fail.png"}},orderStatusMap:{s1:"https://s0.pipi.cn/wxapp/images/order/refund-pending.png",s2:"https://s0.pipi.cn/wxapp/images/order/refund-success.png"},theme:d.$theme,showSuccessPopup:!1,popupData:{},hasAuth:!0,dealList:[],allDealList:[],showDealList:!0,showingAllDealList:!0,recommendSnack:{},showingRecommendSnack:!1,bonusData:{},bonusRequestNum:0,bonusRequestMaxNum:5,shareBonusUrl:"",userAvatarUrl:"",isPreviewImg:!1,emanGoods:[],toEmanWithAPI:!1,emanAppId:"wx28d3fabd22c59503",emanMoreCount:0,emanMoreURL:"",enVersion:"release",showTicketDialog:0,noTicketDialog:!1},needLoading:!0,onLoad:function(e){var t=this;this.options=e,this.deal=new c({page:this}),m=wx.createInnerAudioContext(),this.setData(n({},e,{isFifthPage:5===d.pages().length})),this.setData({timestamp:e.timestamp||"",orderId:e.orderId||"",authorId:e.authorId||"",isWxPapay:"1"===e.isWxPapay,toEmanWithAPI:this.canUseNavAPI()}),e.orderId&&this.loadCache(e.orderId),wx.hideShareMenu(),m.onPlay((function(){t.setData({controlStatus:"pendding"})})),m.onPause((function(){t.setData({controlStatus:"play-pause"})})),m.onStop((function(){t.setData({controlStatus:"play-ready"})})),m.onEnded((function(){t.setData({controlStatus:"play-ready"})}))},toggleTicketDialog:function(){this.setData({showTicketDialog:2});var e=this.options,t=e.movieId,a=e.orderId,n=e.cinemaId,r=e.otherUserId,i=Date.now(),s=Math.floor(96*Math.random()+5),c=r.substr(-5),u=d.getPropSafely("channelId",d,""),l=d.getPropSafely("$user.token",d,""),h=(0,o.default)(""+a+n+t+c),p="method=POST&token="+l+"&timestamp="+i+"&User-Agent=wxapp&index="+s+"&channelId="+u+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA",m=(0,o.default)(p);d.request().post("/ordershare/saveGuestInfo.json").host("api").send({shareKey:h}).header({token:l,timestamp:i,channelId:u,index:s,sign:m,"content-type":"application/json"}).end().then((function(e){})),r!=d.getPropSafely("$user.userId",d,"")&&this.subscribeMessage({movieId:t,orderId:a})},subscribeMessage:function(e){var n=this;return a(regeneratorRuntime.mark((function a(){var r,o,i,s;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=e.movieId,o=e.orderId,!(i=d.get("ticket_share_subscribe_called")||[]).includes(r)){a.next=4;break}return a.abrupt("return");case 4:return d.set("ticket_share_subscribe_called",[].concat(t(i),[r])),a.next=7,n.requestSubscribeMessage({tplKey:"ticket_share",biz:n.SM_BIZ_ENUM.ORDER,scene:o,isShowGuide:!0,isShowReOpenGuide:!0}).catch((function(e){return e}));case 7:(s=a.sent)&&s.success&&s.successTpls.includes(1)&&n.toast("影片开场前会通知你～");case 9:case"end":return a.stop()}}),a,n)})))()},doNotMove:function(){},controlHandler:function(){var e=this,t=this.data.controlStatus;"play-ready"===t||"play-pause"===t?this.setData({controlStatus:"play-ready"},(function(){m.autoplay=!0,m.src=e.data.recordUrl,m.play()})):"pendding"===t&&m.stop()},getSharecard:function(){var e=this,t=this.data,a=t.orderId,n=t.authorId,r=t.timestamp;d.request().get(l+"/activity/share/card/"+a+".json?authorId="+n+"&timestamp="+r).header({Token:d.$user.token}).end((function(t,a){if(!t){var n=a.body.data,r=e.data.orderExpired;return n.shareCard&&!r&&e.setData({previewShareCard:!0}),void e.setData({imgCover:n.shareCard.picUrls[0],content:n.shareCard.content,recordUrl:n.shareCard.audioUrl,created:s.formatDate(new Date(n.shareCard.timestamp),"M月d日 hh: mm"),nickName:n.shareCard.nickName,avatarUrl:n.shareCard.avatarUrl})}e.toast(t.message)}))},gotoDetail:function(){var e=this.data,t=e.orderId,a=e.authorId,n=e.timestamp;wx.navigateTo({url:"/pages/share-card/share/index?orderId="+t+"&authorId="+a+"&timestamp="+n})},cancelPreviewCard:function(){this.setData({previewShareCard:!1}),m.stop()},onShow:function(){var e=this;this.setData({fromCard:!0}),d.checkLogin((function(){e.onPullDownRefresh()}),(function(){d.goto(-1)}))},onReady:function(){var e=this;!0===h&&(h=!1),setTimeout((function(){wx.createSelectorQuery().select(".activityParent").boundingClientRect().exec((function(t){try{p=d.systemInfoSync().windowHeight,t&&t[0]&&t[0].top<p&&(d.$location,e.statsForwakaka("b_qua6zn3g"),h=!0)}catch(e){}}))}),500)},onPageScroll:function(){var e=this;wx.createSelectorQuery().select(".activityParent").boundingClientRect().exec((function(t){!h&&t&&t[0]&&t[0].top<p&&(e.statsForwakaka("b_qua6zn3g"),h=!0)})),this.setData({showingRecommendSnack:!1}),this.adBanner&&this.adBanner.onPageScroll()},onPullDownRefresh:function(){var e=this;wx.getNetworkType({success:function(t){if("none"!==t.networkType){e.getShareOrderInfo(e.options);var a=e.data,n=a.isShareModal,r=a.timestamp;!n&&r&&(setTimeout((function(){return e.getSharecard()}),1e3),e.setData({isShareModal:!0}))}else e.loading(!1),e.setData({showNetError:!0})}})},loadCache:function(e){var t=d.get("order_details");if(t[e]){var a=d.get("eggs"),n=t[e];a[e]&&(n.endEgg=a[e]),this.needLoading=!1,this.setData(n)}},updateCacheObjKey:function(e,t,a){var n=d.get(e)||{};-1!==(d.get("orderIds")||[]).indexOf(t.toString())&&(n[t]=a,d.set(e,n))},jumpToMemberCard:function(e){var t=e.currentTarget.dataset.url,a=void 0;a="/pages/membercard/new-card?crystalCardId=",decodeURIComponent(t).replace(/\/detail\/(\d+)/,(function(e,t){a+=t})),d.goto(a)},getEManGoods:function(e){var t=this;return d.request().get("/proxy/Api/open.goods.search").query({page:1,pagesize:12,type:2,keyword:e}).header({"x-host":"http://uopen.vip.qq.com"}).end().then((function(e){var a=d.getPropSafely("body.data.goods",e,[]).slice(0,12),n=d.getPropSafely("body.data.total",e,0),r=""+d.getPropSafely("body.data.url",e,"/pages/home/home");r+=r.indexOf("?")>-1?"&adtag=maoyan-ticketinfo":"?adtag=maoyan-ticketinfo",a.map((function(e){e.url&&(e.url.indexOf("?")>-1?e.url=e.url+"&adtag=maoyan-ticketinfo":e.url=e.url+"?adtag=maoyan-ticketinfo")})),t.setData({emanGoods:a,emanMoreCount:n,emanMoreURL:r}),a.length>0&&t.stats("b_w0jl4yj1")})).catch((function(e){t.reportError({message:"获取鹅漫商品失败",error:{stack:e.stack,message:e.message}})}))},navToEman:function(e){var t=this,a=d.getPropSafely("currentTarget.dataset.url",e,"/pages/home/home"),n=d.getPropSafely("currentTarget.dataset.nav",e,null);wx.navigateToMiniProgram({appId:this.data.emanAppId,path:a,envVersion:this.data.enVersion,success:function(){n&&t.stats(n)}})},getShareOrderInfo:function(e){var t=this;return a(regeneratorRuntime.mark((function a(){var n,r,i,s,c,l,h,p,m,g,f,v,y,w,I,S;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.movieId,r=e.orderId,i=e.cinemaId,s=e.otherUserId,c=s.substr(-5),l=Date.now(),h=Math.floor(96*Math.random()+5),p=d.getPropSafely("channelId",d,""),m=d.getPropSafely("$user.token",d,""),g=(0,o.default)(""+r+i+n+c),a.next=9,d.deviceInfoByQQ().catch((function(e){return t.reportError(e)}));case 9:if(f=a.sent,v=void 0,y=void 0,!d._code){a.next=16;break}v=d._code,a.next=18;break;case 16:return a.next=18,d.updateCode().then((function(e){v=e})).catch((function(e){t.reportError(e)}));case 18:return a.next=20,d.getFingerprint().then((function(e){y=e}));case 20:w={otherUserId:Number(s),actionType:2,openId:d.$user.openId||"",userId:d.$user.userId,orderId:r,cityId:d.getPropSafely("$location.city.id",d,1),clientType:"wechat_small_program",userAgent:"wxapp",version:d.version,deviceInfoByQQ:f,channelId:p,uuid:d.$uuidV2,code:v,wechatFingerprint:y},I="method=POST&token="+m+"&timestamp="+l+"&User-Agent=wxapp&index="+h+"&channelId="+p+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA",S=(0,o.default)(I),t.setData({showNetError:!1,orderExpired:!1}),t.loading(),d.request().post("/ordershare/getShareOrder.json").host("api").send({riskReq:w,shareKey:g,cinemaId:i,movieId:n,partUserId:c,orderId:r}).header({token:m,timestamp:l,channelId:p,index:h,sign:S,"content-type":"application/json"}).end().then((function(e){t.loading(!1);var a=e.body,n=a.data;if(a.success&&n){n.movieImage=d.img(n.movieImage,{w:440,h:600});var r=t.data,o=r.showTicketDialog;if(r.noTicketDialog,0===o&&t.stats("view","b_movie_9xg0sktk_mv",{cinemaid:i}),t.setData({showInfo:!0,order:n,cinema:{cinemaId:n.cinemaId},showTicketDialog:0===o?1:2}),t.adBanner)t.adBanner.refresh();else{t.adBanner=new u({page:t,positionIds:"1100",params:{movieId:n.movieId}});var s={cityId:d.getPropSafely("$location.city.id",d,1),userId:(d.getUser()||{}).userId||"",params:{movieId:n.movieId}};t.adBanner.render(s)}t.getDealList(n.cinemaId,n.seatsList.length)}else e.body.message&&t.toast("无法获取影票，请联系客服 \n 1010-5335"),t.stats("view","b_movie_h4l4gbvd_mv",{cinemaid:i}),t.setData({orderExpired:!0,showInfo:!1})})),setTimeout((function(){t.data.showInfo||t.data.orderExpired||t.setData({showNetError:!0})}),1e4);case 27:case"end":return a.stop()}}),a,t)})))()},getDealList:function(e){var t=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=d.$user,r=d.$location;d.request().get("/goods/queryDealList.json").query({cinemaId:e,channel:13,channelId:d.channelId,uuid:d.$uuidV2,ci:r.city?r.city.id:1,userid:n.userId,seatNum:a}).header({token:n.token}).host("api").decrawler().then((function(e){if(200===e.statusCode&&e.body.success&&e.body.data.snackList){var a=e.body.data,n=a.recommend,r=a.snackList,o=t.data.order,i=r.filter((function(e){return!e.groupDealFlag})).map((function(e,a){return e.imageUrl=e.imageUrl.replace(/(w.h\/)/,""),t.stats("b_aua8s954",{index:a,cinemaid:o.cinemaId}),e}));i.length>5&&t.stats("b_q4gkvgaw"),t.canShowRecommendSnack(i.length,n),t.setData({dealList:i.slice(0,5),allDealList:i,showingAllDealList:i.length<=5})}})).catch((function(e){t.reportError(e)}))},canShowRecommendSnack:function(e,t){var a=this,n=e>0;if(!t||!t.firstTitle)return this.setData({showingRecommendSnack:!1});if(n)try{var r=d.systemInfoSync().winHeight;wx.createSelectorQuery().select("#first-panel").boundingClientRect().exec((function(e){(n=n&&r-e[0].bottom<100)&&(t.firstTitle=t.firstTitle.replace("{",'<span class="price">').replace("}","</span>"),t.firstTitle='<div class="price-text">'+t.firstTitle+"</div>"),a.setData({showingRecommendSnack:n,recommendSnack:t})}))}catch(e){this.setData({showingRecommendSnack:n})}else this.setData({showingRecommendSnack:!1})},closeRecommandSnack:function(){this.setData({showingRecommendSnack:!1})},showAllDealList:function(){this.setData({dealList:this.data.allDealList,showingAllDealList:!0})},getEgg:function(e){var t=this;return(0,r.egg)(e).then((function(e){e&&(t.setData({endEgg:e}),t.updateCacheObjKey("eggs",t.data.id,e))}))},onTapMap:function(){var e=this.data.order;wx.openLocation({name:e.cinemaName,latitude:Number(e.cinemaLatitude),longitude:Number(e.cinemaLongitude),address:e.cinemAddress})},onTapMobile:function(e){wx.makePhoneCall({phoneNumber:e.target.dataset.mobile})},hideExplain:function(e){if("explain"!==e.target.dataset.id){var t=this.data;t.migrateExplain.hide=!0,this.setData(t)}},onHide:function(){this.setData({migrateExplain:{hide:!0,content:[]}})},errRedirect:function(){wx.switchTab({url:"/pages/movie/index"})},onTapScrollToGoods:function(){wx.createSelectorQuery().select("#deal-list").boundingClientRect().exec((function(e){wx.pageScrollTo&&wx.pageScrollTo({scrollTop:e[0].top})}))},hideBonusmodal:function(e){if("closeBtn"!==e.target.dataset.id){var t=this.data;t.bonusModalShow=!1,this.setData(t)}},statsForwakaka:function(e){var t=d.$location;e&&this.stats(e,{city_id:t.city?t.city.id:1,user_id:d.$user.userId,cinema_id:this.data.cinema.id,wakakaadvert:this.data.orderActivitys&&0!==this.data.orderActivitys.length?this.data.orderActivitys[0].jumpUrl:""})},canUseNavAPI:function(){var e=d.systemInfoSync().SDKVersion||"2.0.7";return s.compareVersion(e,"2.0.6")<1},empty:function(){},goHome:function(){var e=this.options.cinemaId;this.stats("b_movie_h4l4gbvd_mc",{cinemaid:e}),wx.switchTab({url:"/pages/movie/index"})},onTapAdBanner:function(e){this.adBanner.onTapAdBanner(e),this.stats("b_movie_gv79fbiy_mc")},onBannerChagne:function(e){this.adBanner.onBannerChagne(e.detail.current)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/ticketShare/index.js'});require("pages/ticketShare/index.js");