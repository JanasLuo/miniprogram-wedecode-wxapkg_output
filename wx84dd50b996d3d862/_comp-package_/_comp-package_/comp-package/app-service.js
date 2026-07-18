var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['comp-package/home-ev-cards/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['comp-package/home-tag-card/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['comp-package/quick-icons/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['comp-package/talk-price-entrance/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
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
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[2,'!'],[[7],[3,'isHide']]])
Z([3,'home-ev-cards ev-section athmFlex athmFlexJCB'])
Z([[6],[[7],[3,'swiperList']],[3,'length']])
Z([[6],[[7],[3,'brandList']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./comp-package/home-ev-cards/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comp-package/home-ev-cards/index.wxml'] = [$gwx0_XC_0, './comp-package/home-ev-cards/index.wxml'];else __wxAppCode__['comp-package/home-ev-cards/index.wxml'] = $gwx0_XC_0( './comp-package/home-ev-cards/index.wxml' );
	;__wxRoute = "comp-package/home-ev-cards/index";__wxRouteBegin = true;__wxAppCurrentFile__="comp-package/home-ev-cards/index.js";define("comp-package/home-ev-cards/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),a=c(require("../../service/location.js")),i=c(require("../../requests/request.js")),n=c(require("../../utils/debounce.js")),s=require("../../service/getSetting.js"),o=c(require("../../service/user.js"));function c(e){return e&&e.__esModule?e:{default:e}}var u="4|127|1837|0|206302|305862";Component({options:{pureDataPattern:/^_/},properties:{refreshNumber:{type:Number,value:0,observer:function(e,t){if(e&&e!==t){if(!this.data.__compReady)return void console.warn("组件未准备完毕");if(!this.data.__compLoaded)return void console.warn("组件数据未加载完毕");if(!this.data.__compShow)return;this.getCompInfo()}}}},data:{__compShow:!1,__compReady:!1,__compLoaded:!1,__observerCard:null,__refreshSwitch:!1,isHide:!1,swiperList:[],current:0,brandList:[],filterList:[{name:"5-8万",path:"/tool-package/pages/filter/index?price=5_8&fueltypedetail=4,5,6&chooseNumber=3"},{name:"SUV",path:"/tool-package/pages/filter/index?levelid=16,17,18,19,20&fueltypedetail=4,5,6&chooseNumber=3"},{name:"纯电动",path:"/tool-package/pages/filter/index?fueltypedetail=4&chooseNumber=1"}]},lifetimes:{ready:function(){this.data.__compReady=!0,this.getCompInfo()},detached:function(){this.data.__observerCard&&this.data.__observerCard.disconnect()}},methods:{swiperChange:function(e){var t=this,r=e.detail.current;this.setData({current:r},(function(){t.seriesWrapperShow()}))},handleSeriesClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.idx,i=this.data.swiperList[r][a];getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_recommend_car_click",{position:i.position,seriesid:i.seriesid}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(i.seriesid)})}),300),handleInquiryClick:(0,n.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.idx,i=this.data.swiperList[r][a];getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{seriesid:i.seriesid,position:i.position,linkid:u}),getApp().inquiry({linkid:u,seriesid:i.seriesid})}),300),handleBrandMoreClick:(0,n.default)((function(){getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_brand_more_click"),wx.navigateTo({url:"/pages/evcar/index"})}),300),handleBrandClick:(0,n.default)((function(e){var t=e.currentTarget.dataset.index,r=this.data.brandList[t];getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_brand_brand_click",{position:t+1,brandid:r.id}),wx.navigateTo({url:"/car-package/pages/brand/index?brandid=".concat(r.id,"&brandname=").concat(encodeURIComponent(r.name))})}),300),handleFilterClick:(0,n.default)((function(e){var t="更多条件",r="/tool-package/pages/filter/index",a=e.currentTarget.dataset.index;if(parseInt(a)<99){var i=this.data.filterList[a];t=i.name,r=i.path}getApp().AH_STAT.Event.stat("evt","click","autowx_evchannel_require_require_click",{name:t}),wx.navigateTo({url:r})}),300),getCompInfo:function(){var e=this;return r(t().mark((function r(){var i,n,s,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.data.__compLoaded=!1,t.next=3,a.default.getArea();case 3:return i=t.sent,t.next=6,e.getSeries(i.cityid);case 6:return t.next=8,e.getBrands(i.cityid);case 8:if(e.data.__compLoaded=!0,n=e.data,s=n.swiperList,o=n.brandList,0!==s.length&&0!==o.length){t.next=14;break}return console.error("获取数据失败"),e.setData({isHide:!0}),t.abrupt("return");case 14:getApp().AH_STAT.Event.stat("evt","show","autowx_evchannel_recommend_car_show"),getApp().AH_STAT.Event.stat("evt","show","autowx_evchannel_require_require_show"),getApp().AH_STAT.Event.stat("evt","show","autowx_evchannel_brand_brands_show"),e.observerCompShow();case 18:case"end":return t.stop()}}),r)})))()},getSeries:function(a){var n=this;return r(t().mark((function r(){var c,u,d,p,l,h,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(c=[],!n.data.swiperList.length){t.next=6;break}if(!n.data.__refreshSwitch){t.next=4;break}return t.abrupt("return");case 4:n.data.__refreshSwitch=!0,u=setTimeout((function(){n.data.__refreshSwitch=!1,clearTimeout(u)}),1e3);case 6:return t.prev=6,t.next=9,(0,s.getSettingsStatus)();case 9:return d=t.sent,p=wx.getStorageSync("com.autohome.wxapp.uuid"),l=o.default.getUser()?o.default.getUser().userid:0,d||(l=0,p="autohome_".concat(p)),h={appkey:getApp().globalData.statAppKey,newenergy:!0,limit:20,userid:l,cityid:a,uuid:p},t.next=16,i.default.getEvCarLikeList({data:h});case 16:if(!(_=t.sent).returncode){t.next=19;break}throw _;case 19:c=_.result.splice(0,9).map((function(t,r){var a=t.minprice?"".concat((t.minprice/1e4).toFixed(2),"万起"):"暂无报价";return e(e({},t),{},{position:r,price:a})})).reduce((function(e,t,r,a){return r%3==0&&e.push(a.slice(r,r+3)),e}),[]),t.next=25;break;case 22:t.prev=22,t.t0=t.catch(6),console.log(t.t0);case 25:if(c.length){t.next=27;break}return t.abrupt("return");case 27:n.data.swiperList=c,n.setData({current:0,swiperList:c},(function(){n.seriesWrapperShow()}));case 29:case"end":return t.stop()}}),r,null,[[6,22]])})))()},getBrands:function(e){var a=this;return r(t().mark((function r(){var n,c,u,d,p,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=[],t.prev=1,t.next=4,(0,s.getSettingsStatus)();case 4:return c=t.sent,u=wx.getStorageSync("com.autohome.wxapp.uuid"),d=o.default.getUser()?o.default.getUser().userid:0,c||(d=0,u="autohome_".concat(u)),p={appkey:getApp().globalData.statAppKey,cityid:e,userid:d,uuid:u},t.next=11,i.default.getEvCarHotBrand({data:p});case 11:0===(l=t.sent).returncode&&(n=l.result.splice(0,3)),t.next=18;break;case 15:t.prev=15,t.t0=t.catch(1),console.log(t.t0);case 18:if(n.length){t.next=20;break}return t.abrupt("return");case 20:a.data.brandList=n,a.setData({brandList:n});case 22:case"end":return t.stop()}}),r,null,[[1,15]])})))()},seriesWrapperShow:function(){var e=this.data;(e.swiperList[e.current]||[]).map((function(e){getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{seriesid:e.seriesid,position:e.position,linkid:u})}))},observerCompShow:function(){var e=this;this.data.__observerCard&&this.data.__observerCard.disconnect(),this.data.__observerCard=this.createIntersectionObserver(this),this.data.__observerCard.relativeToViewport({top:0,bottom:-80}).observe(".home-ev-cards",(function(t){e.data.__compShow=!1,0!=t.intersectionRatio&&(e.data.__compShow=!0)}))}}});
},{isPage:false,isComponent:true,currentFile:'comp-package/home-ev-cards/index.js'});require("comp-package/home-ev-cards/index.js");$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'compHidden']])
Z([[2,'!'],[[7],[3,'compHidden']]])
Z([3,'homepage-feed-cards'])
Z([[6],[[7],[3,'seriesList']],[3,'length']])
Z([[7],[3,'seriesList']])
Z([3,'index'])
Z([3,'cardItemClick'])
Z([a,[3,'athmFlex athmFlexAIC hfc__item '],[[2,'&&'],[[7],[3,'isOpened']],[[2,'==='],[[6],[[7],[3,'item']],[3,'seriesId']],[[7],[3,'currentSeriesId']]]]])
Z([[7],[3,'index']])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'seriesList']],[3,'length']],[1,1]]])
Z(z[7][2])
Z([[7],[3,'isOpened']])
Z([[7],[3,'currentSeriesInfoLoaded']])
Z([3,'ele'])
Z([[7],[3,'currentSeriesBanners']])
Z(z[5])
Z([3,'resourceClick'])
Z([a,[3,'athmBorderBox hfc__cards__right type'],[[6],[[7],[3,'ele']],[3,'typeId']]])
Z(z[17][2])
Z([[2,'==='],[[6],[[7],[3,'ele']],[3,'typeId']],[1,5]])
Z(z[16])
Z([3,'athmBorderBox athmFlex athmFlexAIC hfc__info'])
Z([3,'1'])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./comp-package/home-tag-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(r,oH)
if(_oz(z,1,e,s,gg)){oH.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',2,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
var aL=_v()
_(oJ,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['bindtap',6,'class',1,'data-index',2],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,9,bO,eN,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
if(_oz(z,10,bO,eN,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,4,tM,e,s,gg,aL,'item','index','index')
}
var lK=_v()
_(cI,lK)
if(_oz(z,11,e,s,gg)){lK.wxVkey=1
var hU=_v()
_(lK,hU)
if(_oz(z,12,e,s,gg)){hU.wxVkey=1
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_mz(z,'view',['bindtap',16,'class',1,'data-type',2],[],lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,19,lY,oX,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,14,cW,e,s,gg,oV,'ele','index','index')
}
var o4=_mz(z,'view',['bindtap',20,'class',1,'data-type',2],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,23,e,s,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
_(lK,o4)
hU.wxXCkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
}
hG.wxXCkey=1
oH.wxXCkey=1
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comp-package/home-tag-card/index.wxml'] = [$gwx0_XC_1, './comp-package/home-tag-card/index.wxml'];else __wxAppCode__['comp-package/home-tag-card/index.wxml'] = $gwx0_XC_1( './comp-package/home-tag-card/index.wxml' );
	;__wxRoute = "comp-package/home-tag-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="comp-package/home-tag-card/index.js";define("comp-package/home-tag-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/defineProperty"),r=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../service/location.js")),s=d(require("../../utils/debounce.js")),a=d(require("../../requests/request")),i=d(require("../../utils/util.js")),c=d(require("../../service/user")),o=require("../../utils/ImageCommon.js"),u=d(require("../../service/getSetting.js"));function d(e){return e&&e.__esModule?e:{default:e}}var l="4|127|1837|0|206191|305641",p=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r={2:"车主成交价",3:"热门车型",4:"车系详情",5:"最新资讯",6:"销量排行",7:"参数配置"};return e.map((function(e){return{typeId:e,name:r[e]}}))};Component({options:{pureDataPattern:/^_/},properties:{refreshNumber:{type:Number,value:0,observer:function(e,r){var t=this;if(e&&e!==r&&this.data.__compShow){if(!this.data.currentSeriesInfoLoaded)return void console.log("未加载完毕");this.setData({currentSeriesId:0,currentSeriesInfo:null,currentSeriesBanners:[],currentSeriesInfoLoaded:!1},(function(){t.getCompInfo()}))}}}},data:{__compShow:!1,__observerCard:null,__observerFinalPrice:null,__seriesBanners:{},scrollLeft:0,compHidden:!1,isOpened:!0,currentSeriesId:0,currentSeriesInfo:null,currentSeriesBanners:[],currentSeriesInfoLoaded:!1,seriesList:[]},lifetimes:{ready:function(){this.getCompInfo()},detached:function(){this.data.__observerCard&&this.data.__observerCard.disconnect(),this.data.__observerFinalPrice&&this.data.__observerFinalPrice.disconnect()}},methods:{cardSwitchClick:(0,s.default)((function(){var e=this,r=this.data,t=r.currentSeriesId,n=r.seriesList,s=r.isOpened,a=t;a||(a=n[0].seriesId),getApp().AH_STAT.Event.stat("evt","click","auto_mini_car_close_open_click",{type:s?1:0}),this.setData({currentSeriesInfo:null,currentSeriesBanners:[],currentSeriesInfoLoaded:!1,currentSeriesId:a,isOpened:!this.data.isOpened},(function(){e.getSeriesInfo()}))})),cardItemClick:(0,s.default)((function(e){var r=this,t=this.data.seriesList,n=e.currentTarget,s=n.dataset.index,a=n.offsetLeft;try{var i=a,c=getApp().globalData.windowWidth;wx.createSelectorQuery().in(this).selectAll(".hfc__item").boundingClientRect((function(e){if(e.length){var t=e[s],n=i-(c-t.width)/2;n<0&&(n=0),r.setData({scrollLeft:n})}})).exec()}catch(e){console.error(e)}var o=t[s],u=o.typeId,d=o.seriesId,l=o.seriesName,p={typeid:u,position:s,seriesid:d,seriesname:l};getApp().AH_STAT.Event.stat("evt","click","auto_mini_car_choose_series_click",p),this.setData({currentSeriesInfo:null,currentSeriesBanners:[],currentSeriesInfoLoaded:!1,currentSeriesId:d,isOpened:!0},(function(){r.getSeriesInfo()}))})),resourceClick:(0,s.default)((function(e){var r=e.currentTarget.dataset.type,t=this.data,n=t.currentSeriesInfoLoaded,s=t.currentSeriesId,a=t.seriesList;if(n){var c=parseInt(r),o=a.findIndex((function(e){return e.seriesId===s})),u=a[o],d=u.typeId,p=u.seriesId,f=u.seriesName,v=u.banners.find((function(e){return e.typeId===c})),h={typeid:d,type:c,seriesid:p,seriesname:f,position:o};if(getApp().AH_STAT.Event.stat("evt","click","auto_mini_car_choose_card_click",h),0!==c){if([1,3,4,5].includes(c)){var m={anchor:1,seriesid:s};return 5===c&&(m.pagetype="article"),void wx.navigateTo({url:"/car-package/pages/series/index".concat(i.default.setQueryParam(m))})}if(2===c)return getApp().ah_stat().Event.stat("evt","click","auto_link_enter_click",{linkid:l,seriesid:s}),void getApp().inquiry({windowType:2,linkid:l,seriesid:s});if(6!==c)7!==c||wx.navigateTo({url:"/view/series/config?seriesid=".concat(s)});else{var _=i.default.setQueryParam(v.params).replace("?","");wx.navigateTo({url:"/package2/pages/carRanking/index?page=carSalesSort&".concat(_)})}}else wx.navigateTo({url:"/car-package/pages/pic/list/index?seriesid=".concat(s)})}})),getCompInfo:function(){var e=this;return t(r().mark((function t(){var s,i,d,l,f,v,h,m;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,e.data.__seriesBanners={},r.next=4,n.default.getArea();case 4:return s=r.sent,i=wx.getStorageSync("com.autohome.wxapp.uuid"),d=c.default.getUser()||{},r.next=9,(0,u.default)();case 9:return l=r.sent,f={uuid:i,cityid:s.cityid,userid:d.userid||0,appkey:getApp().globalData.statAppKey},l||(f.userid=0,f.uuid="autohome_".concat(f.uuid)),r.next=14,a.default.getCarSelectionCards({data:f});case 14:if(!(v=r.sent).returncode&&v.result&&v.result.list&&v.result.list.length){r.next=17;break}throw v;case 17:h=v.result.list.map((function(e){return{typeId:e.type,typeIds:e.typeIds,brandLogo:o.ImageCommon.ConvartImage(e.brandlogo,"40x40_0_c40_"),banners:p(e.typeIds),seriesId:e.seriesid,seriesName:e.name,seriesLevel:e.level,seriesPrice:e.minpriceStr,seriesPic:o.ImageCommon.ConvartImage(e.pic,"360x204_0_c43_"),seriesPicTotal:e.picallnum}})),m=h[0],e.setData({scrollLeft:0,compHidden:!1,seriesList:h,currentSeriesInfo:m,currentSeriesId:m.seriesId,currentSeriesBanners:m.banners},(function(){e.observerCompShow(),e.data.isOpened&&e.getSeriesInfo()})),r.next=26;break;case 22:r.prev=22,r.t0=r.catch(0),console.error(r.t0),e.setData({compHidden:!0,isOpened:!1,currentSeriesId:0,currentSeriesInfo:null,currentSeriesBanners:[],currentSeriesInfoLoaded:!0});case 26:case"end":return r.stop()}}),t,null,[[0,22]])})))()},getSeriesInfo:function(){var e=this;return t(r().mark((function t(){var n,s,a,i,c;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=e.data,s=n.currentSeriesId,a=n.seriesList,i=a.find((function(e){return e.seriesId===s})),c=i.banners,e.data.currentSeriesInfo=i,e.setData({currentSeriesInfo:i,currentSeriesBanners:c,currentSeriesInfoLoaded:!0},(function(){e.observeFinalPriceShow(),e.data.__seriesBanners[s]||e.getSeriesSubBanners()}));case 5:case"end":return r.stop()}}),t)})))()},getSeriesSubBanners:function(){var s=this;return t(r().mark((function t(){var a,i,c,o,u,d,l,f,v,h,m,_,g,I,b,S,x,k,y,w,A,C,L;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=s.data,i=a.isOpened,c=a.seriesList,o=a.currentSeriesId,u=a.currentSeriesInfo,d=u.typeIds,l=u.seriesName,f=u.seriesPrice,v=c.findIndex((function(e){return e.seriesId===o})),i&&o){r.next=4;break}return r.abrupt("return");case 4:return r.next=6,n.default.getArea();case 6:if(h=r.sent,m=p(d),!d.includes(2)){r.next=14;break}return r.next=11,s.getSeriesFinalPrice(2,o,h.cityid);case 11:_=r.sent,g=m.findIndex((function(e){return 2===e.typeId})),m[g].subname=_||"xx.xx万起";case 14:if(!d.includes(3)){r.next=20;break}return r.next=17,s.getSeriesHotSpec(3,o);case 17:I=r.sent,b=m.findIndex((function(e){return 3===e.typeId})),m[b].subname=I;case 20:if(d.includes(4)&&(S="".concat(l," ").concat(f),x=m.findIndex((function(e){return 4===e.typeId})),m[x].subname=S),!d.includes(5)){r.next=27;break}return r.next=24,s.getSeriesArticleInfo(5,o);case 24:k=r.sent,y=m.findIndex((function(e){return 5===e.typeId})),m[y].subname=k;case 27:if(!d.includes(6)){r.next=34;break}return r.next=30,s.getSeriesSalesRankInfo(3,o);case 30:w=r.sent,A=m.findIndex((function(e){return 6===e.typeId})),m[A].subname=w.name?w.name:"查最新销量排名",m[A].params=w.params?w.params:{};case 34:if(!d.includes(7)){r.next=40;break}return r.next=37,s.getSeriesHotSpec(7,o);case 37:C=r.sent,L=m.findIndex((function(e){return 7===e.typeId})),m[L].subname=C;case 40:s.data.seriesList[v].banners=m,s.setData(e({currentSeriesBanners:m},"seriesList[".concat(v,"].banners"),m));case 42:case"end":return r.stop()}}),t)})))()},getSeriesFinalPrice:function(){var e=arguments;return t(r().mark((function t(){var n,s,i,c,o,u,d,l;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:0,s=e.length>1&&void 0!==e[1]?e[1]:0,i=e.length>2&&void 0!==e[2]?e[2]:0,c="",s&&n){r.next=6;break}return r.abrupt("return",c);case 6:return r.prev=6,r.next=9,a.default.getClubSeriesInfo({data:{seriesId:s,cityId:i,bbsId:s}});case 9:if(!(o=r.sent).returncode&&o.result.dealerInfo){r.next=12;break}throw o;case 12:u=o.result.dealerInfo,d=u.bargainUV,l=u.lastMonthDealPriceFormat,c="".concat(l," ").concat((d/1e4).toFixed(0),"万位车主"),r.next=18;break;case 16:r.prev=16,r.t0=r.catch(6);case 18:return r.abrupt("return",c);case 19:case"end":return r.stop()}}),t,null,[[6,16]])})))()},getSeriesArticleInfo:function(){var e=arguments;return t(r().mark((function t(){var n,s,i,c,o;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:0,s=e.length>1&&void 0!==e[1]?e[1]:0,i="",s&&n){r.next=5;break}return r.abrupt("return",i);case 5:return r.prev=5,c={_appid:"app",channel:"all",search_after:"",info_type:"recommend",page_size:10,express_message:1,series_id:s},r.next=9,a.default.queryContentsBySeriesNew({data:c});case 9:if(!(o=r.sent).returncode&&o.result&&0!==o.result.items.length){r.next=12;break}throw o;case 12:i=o.result.items[0].title,r.next=18;break;case 15:r.prev=15,r.t0=r.catch(5),console.error(r.t0);case 18:return r.abrupt("return",i);case 19:case"end":return r.stop()}}),t,null,[[5,15]])})))()},getSeriesSalesRankInfo:function(){var e=arguments;return t(r().mark((function t(){var n,s,o,u,d,l,p,f;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:0,s=e.length>1&&void 0!==e[1]?e[1]:0,o={name:"",params:{}},s&&n){r.next=5;break}return r.abrupt("return",o);case 5:return u=getApp().globalData.system||wx.getSystemInfoSync(),d=c.default.getUser()||{},r.prev=7,r.next=10,a.default.getSupplyRanking({data:{version:"13.35.5",device_id:getApp().globalData.openid,device_type:u.platform||"",uid:d.userid||0,source:4,series_id:s,city_id:110100,from:12}});case 10:if(!(l=r.sent).returncode&&l.result&&l.result.length){r.next=13;break}throw l;case 13:(p=l.result.find((function(e){return 518===e.typeid})))&&(f=i.default.decryptLink(p.linkurl),o.name=p.name,o.params={date:f.date||"",price:f.price||"",levelid:f.levelid||"",itemindex:f.itemindex||f.rank||""}),r.next=20;break;case 17:r.prev=17,r.t0=r.catch(7),console.error("排名信息",r.t0);case 20:return r.abrupt("return",o);case 21:case"end":return r.stop()}}),t,null,[[7,17]])})))()},getSeriesHotSpec:function(){var e=arguments;return t(r().mark((function t(){var n,s,i,c,o,u,d,l,p,f,v,h,m;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.length>0&&void 0!==e[0]?e[0]:0,s=e.length>1&&void 0!==e[1]?e[1]:0,i="",s&&n){r.next=5;break}return r.abrupt("return",i);case 5:return r.prev=5,r.next=8,a.default.getAttentionBySeries({data:{seriesId:s}});case 8:if(!(c=r.sent).returncode&&c.result){r.next=11;break}throw c;case 11:if(3!==n){r.next=14;break}return i=c.result.name,r.abrupt("return",i);case 14:return r.next=16,a.default.getSpecConfigBySpecId({data:{specid:c.result.id}});case 16:if(!(o=r.sent).returncode&&o.result){r.next=19;break}throw o;case 19:u=o.result,d=u.levelname,l=u.specenginename,p="",f=/\d\.\dT/,(v=l.match(f))&&v.length&&(p=v[0]),p||(h=/\d+马力/,(m=l.match(h))&&m.length&&(p=m[0])),i="".concat(p," ").concat(d),r.next=31;break;case 28:r.prev=28,r.t0=r.catch(5),console.error(r.t0);case 31:return r.abrupt("return",i);case 32:case"end":return r.stop()}}),t,null,[[5,28]])})))()},observerCompShow:function(){var e=this;this.data.__observerCard&&this.data.__observerCard.disconnect(),this.data.__observerCard=this.createIntersectionObserver(this),this.data.__observerCard.relativeToViewport({top:0,bottom:-80}).observe(".homepage-feed-cards",(function(r){e.data.__compShow=!1,0!=r.intersectionRatio&&(e.data.__compShow=!0,getApp().AH_STAT.Event.stat("evt","show","auto_mini_car_choose_card_show",{type:e.data.isOpened?1:0}))}))},observeFinalPriceShow:function(){var e=this;this.data.__observerFinalPrice&&this.data.__observerFinalPrice.disconnect(),this.data.isOpened?this.data.currentSeriesInfo?(this.data.__observerFinalPrice=this.createIntersectionObserver(this),this.data.__observerFinalPrice.relativeToViewport({top:10,bottom:-80}).observe(".hfc__cards",(function(r){if(0!=r.intersectionRatio&&e.data.currentSeriesInfo&&e.data.currentSeriesInfo.typeIds&&e.data.currentSeriesInfo.typeIds.includes(2)){var t={linkid:l,seriesid:e.data.currentSeriesId};getApp().ah_stat().Event.stat("evt","show","auto_link_enter_show",t)}}))):console.info("未获取到车系信息，不监听成交价曝光"):console.info("卡片未展示，不监听成交价曝光")}}});
},{isPage:false,isComponent:true,currentFile:'comp-package/home-tag-card/index.js'});require("comp-package/home-tag-card/index.js");$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[2,'&&'],[[2,'!'],[[7],[3,'isHide']]],[[2,'||'],[[7],[3,'clientType']],[[6],[[7],[3,'list']],[3,'length']]]])
Z([3,'icons-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'compList']],[3,'length']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'compList']],[3,'length']],[1,1]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./comp-package/quick-icons/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',1,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,2,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,3,e,s,gg)){o0.wxVkey=1
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,4,e,s,gg)){cAB.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(f7,c8)
}
f7.wxXCkey=1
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comp-package/quick-icons/index.wxml'] = [$gwx0_XC_2, './comp-package/quick-icons/index.wxml'];else __wxAppCode__['comp-package/quick-icons/index.wxml'] = $gwx0_XC_2( './comp-package/quick-icons/index.wxml' );
	;__wxRoute = "comp-package/quick-icons/index";__wxRouteBegin = true;__wxAppCurrentFile__="comp-package/quick-icons/index.js";define("comp-package/quick-icons/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../service/location.js")),a=o(require("../../utils/debounce.js")),n=o(require("../../utils/util.js")),i=require("../../service/handleAdData.js");function o(e){return e&&e.__esModule?e:{default:e}}Component({options:{pureDataPattern:/^_/},properties:{refreshNumber:{type:Number,value:0,observer:function(e,t){if(e&&e!==t){if(!this.data.__compReady)return void console.warn("组件未准备完毕");if(!this.data.__compLoaded)return void console.warn("组件数据未加载完毕");if(!this.data.__compShow)return;this.getCompInfo()}}},trigger:{type:Boolean,value:!1},city:{type:Boolean,value:!1},list:{type:Array,value:[],observer:function(e){e&&e.length&&this.getCompInfo()}},clientType:{type:Number,value:0}},data:{__compShow:!1,__compReady:!1,__compLoaded:!1,__observerCard:null,isHide:!1,compList:[],current:0},lifetimes:{ready:function(){this.data.__compReady=!0,this.getCompInfo()},detached:function(){this.data.__observerCard&&this.data.__observerCard.disconnect()}},methods:{swiperChange:function(e){var t=this,r=e.detail.current;this.setData({current:r},(function(){t.iconsWrapperShow()}))},resourceClick:(0,a.default)((function(e){var t=e.currentTarget.dataset,r=t.index,a=t.idx,i=this.data,o=i.trigger,s=i.compList[r][a];if(o)this.triggerEvent("sweet",s);else{var c=s.ReportPoint||s.reportPoint,u=s.SweetName||s.sweetName;c&&getApp().AH_STAT.Event.stat("evt","click",c,u),n.default.sweetJumpToNext(s)}})),getCompInfo:function(){var a=this;return t(e().mark((function t(){var n,o,s,c,u,d,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.data,o=n.city,s=n.list,c=n.clientType,!s.length){e.next=5;break}return a.data.__compLoaded=!0,a.renderList(s),e.abrupt("return");case 5:if(c){e.next=8;break}return console.error("请设置 clientType"),e.abrupt("return");case 8:if(a.data.__compLoaded=!1,u={clientType:c},!o){e.next=15;break}return e.next=13,r.default.getArea();case 13:d=e.sent,u.cityid=d.cityid;case 15:return e.next=17,(0,i.getPlainSweetByManager)(u);case 17:if(p=e.sent,a.data.__compLoaded=!0,p.length){e.next=22;break}return a.setData({isHide:!0}),e.abrupt("return");case 22:a.renderList(p);case 23:case"end":return e.stop()}}),t)})))()},renderList:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],r=t.reduce((function(e,t,r,a){return r%5==0&&e.push(a.slice(r,r+5)),e}),[]);this.setData({compList:r},(function(){e.observerCardShow()}))},observerCardShow:function(){var e=this;this.data.__observerCard&&this.data.__observerCard.disconnect(),this.data.__observerCard=this.createIntersectionObserver(this),this.data.__observerCard.relativeToViewport({top:-80,bottom:-80}).observe(".icons-wrapper",(function(t){e.data.__compShow=!1,0!=t.intersectionRatio&&(e.data.__compShow=!0,e.iconsWrapperShow())}))},iconsWrapperShow:function(){var e=this.data;e.compList[e.current].map((function(e){var t=e.ShowPoint||e.showPoint,r=e.SweetName||e.sweetName;t&&getApp().AH_STAT.Event.stat("evt","show",t,r)}))}}});
},{isPage:false,isComponent:true,currentFile:'comp-package/quick-icons/index.js'});require("comp-package/quick-icons/index.js");$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([[7],[3,'canInquiry']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./comp-package/talk-price-entrance/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
var lCB=_v()
_(r,lCB)
if(_oz(z,0,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['comp-package/talk-price-entrance/index.wxml'] = [$gwx0_XC_3, './comp-package/talk-price-entrance/index.wxml'];else __wxAppCode__['comp-package/talk-price-entrance/index.wxml'] = $gwx0_XC_3( './comp-package/talk-price-entrance/index.wxml' );
	;__wxRoute = "comp-package/talk-price-entrance/index";__wxRouteBegin = true;__wxAppCurrentFile__="comp-package/talk-price-entrance/index.js";define("comp-package/talk-price-entrance/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),i=s(require("../../utils/debounce")),r=s(require("../../requests/request.js"));function s(e){return e&&e.__esModule?e:{default:e}}var n="4|127|1837|0|206304|305864";function a(e){return 20===(e=parseInt(e))||30===e}Component({properties:{seriesid:{type:[String,Number],value:0},specid:{type:[String,Number],value:0,observer:function(e){if(e&&!(this.data.loadNum>1)){this.data.loadNum+=1;var t=this.data,i=t.seriesid,r=t.specid;this.data.seriesId=i,this.data.specId=r,this.getSpecInfo(r)}}}},data:{loadNum:1,seriesId:0,specId:0,canInquiry:!1},methods:{getSpecInfo:function(i){var s=this;return t(e().mark((function t(){var c,d,u,p,o,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,r.default.getBasicSpecInfo({data:{specid:i}});case 3:if(!(c=e.sent).returncode&&c.result){e.next=6;break}throw c;case 6:d=c.result.state,u=a(d),s.setData({canInquiry:u}),u&&(p=s.data,o=p.seriesId,l=p.specId,getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:n,seriesid:o,specid:l}),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_config_ask_banner_pv",{linkid:n,seriesid:o,specid:l})),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(0),console.error("获取车型信息",e.t0);case 15:case"end":return e.stop()}}),t,null,[[0,12]])})))()},clickFinalEnter:(0,i.default)((function(){var e=this.data,t=e.seriesId,i=e.specId;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:n,seriesid:t,specid:i}),getApp().AH_STAT.Event.stat("evt","click","auto_mini_config_ask_banner_click",{linkid:n,seriesid:t,specid:i}),getApp().inquiry({seriesid:t,specid:i,linkid:n})}),300)}});
},{isPage:false,isComponent:true,currentFile:'comp-package/talk-price-entrance/index.js'});require("comp-package/talk-price-entrance/index.js");