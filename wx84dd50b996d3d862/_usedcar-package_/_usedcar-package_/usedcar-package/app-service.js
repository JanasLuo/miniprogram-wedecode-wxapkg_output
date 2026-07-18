var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['usedcar-package/components/usedcar/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/archives/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/banner/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/basicInfo/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/carImage/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/pop-carsource/index.json'] = {"component":true,"usingComponents":{"popup":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/pop-reportintro/index.json'] = {"component":true,"usingComponents":{"popup":"/component/pop-up/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/recommend/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/Component/usedcar-consult/index.json'] = {"component":true,"usingComponents":{"popup":"/component/pop-up/index","safe-icon":"/component/app-inquiry-safe-icon/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/carinfo/index.json'] = {"usingComponents":{"page-nodata":"/component/common/list-nodata/index","ad-wx-banner":"/component/ad-wx-banner/index","Banner":"./Component/banner/index","BasicInfo":"./Component/basicInfo/index","Archives":"./Component/archives/index","Recommend":"./Component/recommend/index","CarImage":"./Component/carImage/index","used-inquiry":"/component/usedcar-inquiry/index","interactive-forward":"/component/interactive/carsharephoto/index","pop-carsource":"./Component/pop-carsource/index","usedcar-consult":"./Component/usedcar-consult/index","pop-reportintro":"./Component/pop-reportintro/index","poster":"/component/interactive/playbill/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/config/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","used-inquiry":"/component/usedcar-inquiry/index","usedcar-consult":"../carinfo/Component/usedcar-consult/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/list/index.json'] = {"usingComponents":{"pageLoading":"/component/common/page-loading/index","listLoading":"/component/common/list-loading/index","listNodata":"/component/common/list-nodata/index","usedcar":"../../components/usedcar/index","app-subtab-list":"/component/app-subtab-list/index","used-inquiry":"/component/usedcar-inquiry/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/preview/index.json'] = {"navigationBarTextStyle":"white","usingComponents":{"used-inquiry":"/component/usedcar-inquiry/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/report/components/charts-baozhi/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/report/components/charts/index.json'] = {"component":true,"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['usedcar-package/pages/report/index.json'] = {"usingComponents":{"page-loading":"/component/common/page-loading/index","list-nodata":"/component/common/list-nodata/index","used-inquiry":"/component/usedcar-inquiry/index","usedcar-consult":"../carinfo/Component/usedcar-consult/index","charts":"./components/charts/index","charts-baozhi":"./components/charts-baozhi/index","Recommend":"../carinfo/Component/recommend/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx13();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("usedcar-package/pages/list/data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.submenu=void 0;exports.submenu=[{key:"0",value:"综合排序",clickEvent:"selection_brand_series_list_model_complex",pvEvent:""},{key:"2",value:"价格低",clickEvent:"selection_brand_series_list_model_price",pvEvent:""},{key:"1",value:"价格高",clickEvent:"selection_brand_series_list_model_distance",pvEvent:""},{key:"4",value:"最新发布",clickEvent:"selection_brand_series_list_model_newest",pvEvent:""}];
},{isPage:false,isComponent:false,currentFile:'usedcar-package/pages/list/data.js'});$gwx13_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_0 || [];
function gz$gwx13_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ershouItemTap'])
Z([3,'ershouitem'])
Z([[6],[[7],[3,'itemdata']],[3,'specname']])
Z([[6],[[7],[3,'itemdata']],[3,'specid']])
Z([3,'submarkItem'])
Z([[6],[[7],[3,'itemdata']],[3,'submark']])
Z(z[4])
Z([[2,'=='],[[7],[3,'submarkItem']],[1,'准新车']])
Z([[2,'=='],[[7],[3,'submarkItem']],[1,'新上']])
Z([[2,'=='],[[7],[3,'submarkItem']],[1,'0过户']])
Z([[2,'=='],[[7],[3,'submarkItem']],[1,'顶配']])
Z([[2,'=='],[[7],[3,'submarkItem']],[1,'品牌认证']])
Z([[2,'=='],[[7],[3,'submarkItem']],[1,'质保']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_0=true;
var x=['./usedcar-package/components/usedcar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_0_1()
var oB=_mz(z,'view',['bindtap',0,'class',1,'data-carname',1,'data-specid',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,7,cF,fE,gg)){cI.wxVkey=1
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,8,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(hG,lK)
if(_oz(z,9,cF,fE,gg)){lK.wxVkey=1
}
var aL=_v()
_(hG,aL)
if(_oz(z,10,cF,fE,gg)){aL.wxVkey=1
}
var tM=_v()
_(hG,tM)
if(_oz(z,11,cF,fE,gg)){tM.wxVkey=1
}
var eN=_v()
_(hG,eN)
if(_oz(z,12,cF,fE,gg)){eN.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
return hG
}
xC.wxXCkey=2
_2z(z,5,oD,e,s,gg,xC,'submarkItem','index','submarkItem')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/components/usedcar/index.wxml'] = [$gwx13_XC_0, './usedcar-package/components/usedcar/index.wxml'];else __wxAppCode__['usedcar-package/components/usedcar/index.wxml'] = $gwx13_XC_0( './usedcar-package/components/usedcar/index.wxml' );
	;__wxRoute = "usedcar-package/components/usedcar/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/components/usedcar/index.js";define("usedcar-package/components/usedcar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../utils/debounce.js"))&&t.__esModule?t:{default:t};Component({properties:{itemdata:Object},data:{},methods:{ershouItemTap:(0,e.default)((function(){var t=this.data.itemdata,e=t.specid;t.specname,t.linkurl;this.triggerEvent("click",{infoid:e})})),inquiryTap:(0,e.default)((function(){var t=this.data.itemdata.specid;this.triggerEvent("inquiry",{infoid:t})}),200)}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/components/usedcar/index.js'});require("usedcar-package/components/usedcar/index.js");$gwx13_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_1 || [];
function gz$gwx13_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'info']],[3,'displayopts']],[[2,'>'],[[6],[[6],[[7],[3,'info']],[3,'displayopts']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_1=true;
var x=['./usedcar-package/pages/carinfo/Component/archives/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_1_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/archives/index.wxml'] = [$gwx13_XC_1, './usedcar-package/pages/carinfo/Component/archives/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/archives/index.wxml'] = $gwx13_XC_1( './usedcar-package/pages/carinfo/Component/archives/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/archives/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/archives/index.js";define("usedcar-package/pages/carinfo/Component/archives/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{info:{type:Object,value:{}}},data:{},methods:{imgMoreTap:function(){this.setData({isMore:!0})},moreConfigTap:function(t){var e=t.currentTarget.dataset.type,a=this.data.info,i=a.seriesid,c=a.specid,n=a.id,o=a.cid,s=a.cname,d="auto_second_detail_info_brig_click";2==e&&(d="auto_second_detail_info_para_click"),getApp().ah_stat().Event.stat("evt","click",d),wx.navigateTo({url:"/usedcar-package/pages/config/index?info_id=".concat(n,"&specid=").concat(c,"&seriesid=").concat(i,"&cityid=").concat(o,"&cityname=").concat(s,"&type=").concat(e)})}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/archives/index.js'});require("usedcar-package/pages/carinfo/Component/archives/index.js");$gwx13_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_2 || [];
function gz$gwx13_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_2=true;
var x=['./usedcar-package/pages/carinfo/Component/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/banner/index.wxml'] = [$gwx13_XC_2, './usedcar-package/pages/carinfo/Component/banner/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/banner/index.wxml'] = $gwx13_XC_2( './usedcar-package/pages/carinfo/Component/banner/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/banner/index.js";define("usedcar-package/pages/carinfo/Component/banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{type:Array,value:[]}},data:{current:1},methods:{swiperChange:function(t){var e=t.detail.current;this.setData({current:e+1})},toPreview:function(t){var e=t.currentTarget.dataset.index;this.triggerEvent("preview",e),getApp().ah_stat().Event.stat("evt","click","ershouche_dingbutupian_click")}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/banner/index.js'});require("usedcar-package/pages/carinfo/Component/banner/index.js");$gwx13_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_3 || [];
function gz$gwx13_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'basic'])
Z([[6],[[7],[3,'info']],[3,'referenceprice']])
Z([[2,'>'],[[6],[[6],[[7],[3,'info']],[3,'tags']],[3,'length']],[1,0]])
Z([3,'tag'])
Z([[6],[[7],[3,'info']],[3,'tags']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'index']],[1,3]])
Z([[2,'>='],[[7],[3,'subscribeId']],[1,0]])
Z([[2,'==='],[[7],[3,'subscribeId']],[1,0]])
Z([[2,'>'],[[7],[3,'subscribeId']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_3=true;
var x=['./usedcar-package/pages/carinfo/Component/basicInfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_3_1()
var fS=_n('view')
_rz(z,fS,'class',0,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,1,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,2,e,s,gg)){hU.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',3,e,s,gg)
var oX=_v()
_(oV,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
if(_oz(z,6,t1,aZ,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return e2
}
oX.wxXCkey=2
_2z(z,4,lY,e,s,gg,oX,'item','index','*this')
var cW=_v()
_(oV,cW)
if(_oz(z,7,e,s,gg)){cW.wxVkey=1
var x5=_v()
_(cW,x5)
if(_oz(z,8,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(cW,o6)
if(_oz(z,9,e,s,gg)){o6.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
}
cW.wxXCkey=1
_(hU,oV)
}
cT.wxXCkey=1
hU.wxXCkey=1
_(r,fS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/basicInfo/index.wxml'] = [$gwx13_XC_3, './usedcar-package/pages/carinfo/Component/basicInfo/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/basicInfo/index.wxml'] = $gwx13_XC_3( './usedcar-package/pages/carinfo/Component/basicInfo/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/basicInfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/basicInfo/index.js";define("usedcar-package/pages/carinfo/Component/basicInfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{info:{type:Object,value:{}}},data:{subscribeId:-1},methods:{xunjiaTap:function(){getApp().ah_stat().Event.stat("evt","click","ershouche_detail_top_xunjia_click"),this.triggerEvent("openInquiryDialog",{linkid:"xs_wxapp_9999999999_WXQCZJXCXESCTBXJ_0000_0ALTivSd"})}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/basicInfo/index.js'});require("usedcar-package/pages/carinfo/Component/basicInfo/index.js");$gwx13_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_4 || [];
function gz$gwx13_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imglist']])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'index']],[1,5]])
Z([[2,'||'],[[2,'&&'],[[2,'>='],[[6],[[7],[3,'imglist']],[3,'length']],[1,5]],[[2,'=='],[[7],[3,'index']],[1,4]]],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'imglist']],[3,'length']],[1,3]],[[2,'=='],[[7],[3,'index']],[1,2]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_4=true;
var x=['./usedcar-package/pages/carinfo/Component/carImage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_4_1()
var c8=_v()
_(r,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
if(_oz(z,2,cAB,o0,gg)){aDB.wxVkey=1
var tEB=_v()
_(aDB,tEB)
if(_oz(z,3,cAB,o0,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
aDB.wxXCkey=1
return oBB
}
c8.wxXCkey=2
_2z(z,0,h9,e,s,gg,c8,'item','index','*this')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/carImage/index.wxml'] = [$gwx13_XC_4, './usedcar-package/pages/carinfo/Component/carImage/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/carImage/index.wxml'] = $gwx13_XC_4( './usedcar-package/pages/carinfo/Component/carImage/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/carImage/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/carImage/index.js";define("usedcar-package/pages/carinfo/Component/carImage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{type:Array,value:[],observer:function(t){this.setData({imglist:4==t.length?t.filter((function(t,e){return e<3})):t})}}},data:{isMore:!1,imglist:[]},methods:{imgMoreTap:function(){this.setData({isMore:!0})},toPreview:function(t){var e=t.currentTarget.dataset.index;this.triggerEvent("preview",e),getApp().ah_stat().Event.stat("evt","click","ershouche_xiangqingtupian_click")}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/carImage/index.js'});require("usedcar-package/pages/carinfo/Component/carImage/index.js");$gwx13_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_5 || [];
function gz$gwx13_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popupCarsource'])
Z([[2,'>'],[[6],[[6],[[7],[3,'someLike']],[3,'recommendspulist']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_5=true;
var x=['./usedcar-package/pages/carinfo/Component/pop-carsource/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_5_1()
var bGB=_n('popup')
_rz(z,bGB,'id',0,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,1,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
_(r,bGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/pop-carsource/index.wxml'] = [$gwx13_XC_5, './usedcar-package/pages/carinfo/Component/pop-carsource/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/pop-carsource/index.wxml'] = $gwx13_XC_5( './usedcar-package/pages/carinfo/Component/pop-carsource/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/pop-carsource/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/pop-carsource/index.js";define("usedcar-package/pages/carinfo/Component/pop-carsource/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{someLike:{type:Object,value:{spulist:[],recommendspulist:[]}}},data:{show:!1},methods:{showPop:function(){this.selectComponent("#popupCarsource").showModal()},closePop:function(){this.selectComponent("#popupCarsource").hideModal()},jumpToUsedCar:function(e){var o=e.currentTarget.dataset.carid;wx.redirectTo({url:"/usedcar-package/pages/carinfo/index?id="+o})}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/pop-carsource/index.js'});require("usedcar-package/pages/carinfo/Component/pop-carsource/index.js");$gwx13_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_6 || [];
function gz$gwx13_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popupReportIntro'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_6=true;
var x=['./usedcar-package/pages/carinfo/Component/pop-reportintro/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_6_1()
var oJB=_n('popup')
_rz(z,oJB,'id',0,e,s,gg)
_(r,oJB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/pop-reportintro/index.wxml'] = [$gwx13_XC_6, './usedcar-package/pages/carinfo/Component/pop-reportintro/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/pop-reportintro/index.wxml'] = $gwx13_XC_6( './usedcar-package/pages/carinfo/Component/pop-reportintro/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/pop-reportintro/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/pop-reportintro/index.js";define("usedcar-package/pages/carinfo/Component/pop-reportintro/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{},data:{show:!1},lifetimes:{attached:function(){}},methods:{showPop:function(){this.selectComponent("#popupReportIntro").showModal()},closePop:function(){this.selectComponent("#popupReportIntro").hideModal()}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/pop-reportintro/index.js'});require("usedcar-package/pages/carinfo/Component/pop-reportintro/index.js");$gwx13_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_7 || [];
function gz$gwx13_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_7=true;
var x=['./usedcar-package/pages/carinfo/Component/recommend/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/recommend/index.wxml'] = [$gwx13_XC_7, './usedcar-package/pages/carinfo/Component/recommend/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/recommend/index.wxml'] = $gwx13_XC_7( './usedcar-package/pages/carinfo/Component/recommend/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/recommend/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/recommend/index.js";define("usedcar-package/pages/carinfo/Component/recommend/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{linkid:{type:String,value:"xs_wxapp_9999999999_WXQCZJXCXXCESCGDTJXC_0000_piWaDmHO"},list:{type:Array,value:[]}},data:{},methods:{itemTap:function(t){var a=this.data.linkid,e=t.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","ershouche_detail_tuijianche_click"),wx.navigateTo({url:"/usedcar-package/pages/carinfo/index?id=".concat(e,"&linkid=").concat(a)})}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/recommend/index.js'});require("usedcar-package/pages/carinfo/Component/recommend/index.js");$gwx13_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_8 || [];
function gz$gwx13_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popupConsult'])
Z([3,'inquiry__options'])
Z([3,'inquiry__option'])
Z([[6],[[7],[3,'submitPhone']],[3,'length']])
Z([[2,'!'],[[7],[3,'isShowPhone']]])
Z([[7],[3,'noPhoneInitStatus']])
Z([[7],[3,'isCodeBoxShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_8=true;
var x=['./usedcar-package/pages/carinfo/Component/usedcar-consult/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_8_1()
var hMB=_n('popup')
_rz(z,hMB,'id',0,e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',1,e,s,gg)
var oPB=_n('view')
_rz(z,oPB,'class',2,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,3,e,s,gg)){lQB.wxVkey=1
var tSB=_n('safe-icon')
_rz(z,tSB,'isEncryp',4,e,s,gg)
_(lQB,tSB)
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,5,e,s,gg)){aRB.wxVkey=1
}
lQB.wxXCkey=1
lQB.wxXCkey=3
aRB.wxXCkey=1
_(oNB,oPB)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,6,e,s,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
_(hMB,oNB)
_(r,hMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/Component/usedcar-consult/index.wxml'] = [$gwx13_XC_8, './usedcar-package/pages/carinfo/Component/usedcar-consult/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/Component/usedcar-consult/index.wxml'] = $gwx13_XC_8( './usedcar-package/pages/carinfo/Component/usedcar-consult/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/Component/usedcar-consult/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/Component/usedcar-consult/index.js";define("usedcar-package/pages/carinfo/Component/usedcar-consult/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty");require("../../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),i=p(require("../../../../../utils/cache/cacheutil.js")),r=p(require("../../../../../service/location.js")),o=p(require("../../../../../requests/request.js")),s=p(require("../../../../../utils/debounce.js")),u=p(require("../../../../../service/user.js")),c=p(require("../../../../../utils/util.js")),d=require("../../../../../utils/verify"),h=p(require("../../../../../utils/dayjs.js")),l=p(require("../../../../../service/getWxPhone"));function p(e){return e&&e.__esModule?e:{default:e}}var f="",g=[{type:1,title:"聊聊价格获取更多优惠",btntext:"获取底价",text:["到店有没有红包赠送？","最终成交后有返现吗？","车况报告是否可查？","其他车辆问题"]},{type:2,title:"咨询卖家配置讲解",btntext:"获取免费讲解服务",text:["配置是否加/改装？","是否为高配？","差异配置有哪些？","其他车辆问题"]},{type:3,title:"咨询卖家",btntext:"获取免费讲解服务",text:["想砍砍价格","想了解车况","车况报告是否可查？","车辆问题咨询专家"]}];function b(e){wx.showToast({icon:"none",title:e})}function m(e){for(var t="",n=e.split(""),a=e.length,i=0;i<a;i++){var r=n[i];i>2&&i<7&&(r="*"),t+=r}return t}Component({properties:{carInfo:{type:Object,value:{}}},data:{show:!1,pageData:g[0],dindex:0,artindex:0,activeIndex:0,cityInfo:null,dealerInfo:{},dealeridItems:[],dealerList:[],checkIcsEnd:!1,isCodeBoxShow:!1,isReadPolicyChecked:!1,isShowPhone:!1,submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,noPhoneInitStatus:!1,isShowTips:!1,old2NewInfo:null,similarList:[],loginPhone:"",oldPhone:"",linkid:"",focusStatusBottom:0,tabbarHeight:0},pageLifetimes:{hide:function(){wx.hideKeyboard()}},methods:{showPop:function(e){var t=wx.getSystemInfoSync(),n=t.screenHeight-t.windowHeight;this.setData({tabbarHeight:n});var a=this.selectComponent("#popupConsult");this.getDefaultBaseData(),a.showModal()},closePop:function(){this.selectComponent("#popupConsult").hideModal()},init:function(){this.setData({pageData:g[this.data.dindex],activeIndex:this.data.artindex})},selectText:function(e){this.setData({activeIndex:e.currentTarget.dataset.index})},getDefaultBaseData:function(){var e=this;return a(t().mark((function o(){var s,u;return t().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return o.prev=0,o.next=3,i.default.get(i.default.USERINFOKEY);case 3:s=o.sent,e.setData({submitPhone:s.phone,hiddenPhone:m(s.phone),isShowPhone:!1,noPhoneInitStatus:!1,checkIcsEnd:!0,loginPhone:s.phone},(function(){e.isNeedCheckPhone()})),o.next=12;break;case 7:o.prev=7,o.t0=o.catch(0),l.default.init(),e.setData({isShowPhone:!0,noPhoneInitStatus:!0},(function(){var t=wx.getStorageSync(i.default.usedInquPhone).data;t&&e.setData({submitPhone:t,hiddenPhone:m(t),isShowPhone:!1,noPhoneInitStatus:!1},(function(){e.isNeedCheckPhone()}))})),getApp().AH_STAT.Event.stat("evt","show","auto_login_enter_window_show",{source:3});case 12:return o.next=14,r.default.getArea();case 14:u=o.sent,e.setData({cityInfo:n({},u)},a(t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getSwitchDefaultStatus();case 2:case"end":return t.stop()}}),n)}))));case 16:case"end":return o.stop()}}),o,null,[[0,7]])})))()},getSwitchDefaultStatus:function(){var e=this;return a(t().mark((function n(){var a,i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isReadPolicyChecked){t.next=3;break}return console.log("默认已勾选了, 减少请求次数"),t.abrupt("return");case 3:return a=e.data.carInfo.seriesid,t.prev=4,t.next=7,(0,d.getPrivacyConfig)(a);case 7:i=t.sent,e.setData({isReadPolicyChecked:i}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(4),console.error(t.t0);case 14:case"end":return t.stop()}}),n,null,[[4,11]])})))()},isNeedCheckPhone:function(){var e=this;return a(t().mark((function n(){var a,r,o,s,u,c,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=e.data,r=a.loginPhone,o=a.submitPhone,s=!0,u=wx.getStorageSync(i.default.usedInquPhone),r?s=!(r===o):u.data&&(u.data!==o?s=!0:(c=(0,h.default)(u.time),d=(0,h.default)((0,h.default)().format("YYYY-MM-DD")),l=d.diff(c,"day"),s=l>=3)),e.setData({isCodeBoxShow:s,checkIcsEnd:!0});case 5:case"end":return t.stop()}}),n)})))()},getCodeClick:function(){var e=this;return a(t().mark((function n(){var a,i,r,s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data.submitPhone,!(i=c.default.regExpPhone(a))){t.next=5;break}return b(i),t.abrupt("return");case 5:return t.prev=5,r={data:{phone_num:a}},t.next=9,o.default.postUsedCarInquiryGetCode(r);case 9:(s=t.sent)&&0===s.returncode?(e.setData({getCodeIng:!0}),u=60,e.countTimer=setInterval((function(){if(u<=1)return clearInterval(e.countTimer),void e.setData({getCodeIng:!1,codeTimeCount:60});e.setData({codeTimeCount:u-=1})}),1e3)):wx.showToast({title:"获取验证码失败",icon:"none",duration:2e3}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(5),wx.showToast({title:"获取验证码失败",icon:"none",duration:2e3});case 16:case"end":return t.stop()}}),n,null,[[5,13]])})))()},getPhoneNumberClick:function(e){e.detail.iv?this.getPhoneNumberAsync(e):this.setData({noPhoneInitStatus:!0})},getPhoneNumberAsync:function(e){var n=this;return a(t().mark((function i(){var r;return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return i.prev=0,i.next=3,l.default.getMobileNumber({data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}});case 3:r=i.sent,n.data.submitPhone=r,n.setData({submitPhone:r,hiddenPhone:m(r),isShowPhone:!1,noPhoneInitStatus:!1},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n.setData({isCodeBoxShow:!1,checkIcsEnd:!0});case 1:case"end":return e.stop()}}),e)})))),i.next=12;break;case 8:i.prev=8,i.t0=i.catch(0),console.error(i.t0),n.setData({isCodeBoxShow:!0,checkIcsEnd:!0});case 12:case"end":return i.stop()}}),i,null,[[0,8]])})))()},submitClick:function(){var e=this;return a(t().mark((function n(){var a,r,s,d,h,l,p,f,g,m,v,x,w,k;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.hideKeyboard(),a=e.data,r=a.linkid,s=a.submitPhone,d=a.submitCode,h=a.isReadPolicyChecked,a.old2NewInfo,l=a.cityInfo,p=a.carInfo,f=a.isCodeBoxShow,g=a.similarList,!(m=c.default.regExpPhone(s))){t.next=6;break}return b(m),t.abrupt("return");case 6:if(h){t.next=9;break}return b("请勾选《隐私政策-二手车买卖咨询》"),t.abrupt("return");case 9:if(!f||d){t.next=12;break}return b("请输入验证码"),t.abrupt("return");case 12:return getApp().ah_stat().Event.stat("evt","click","ershouche_xunjiatanchuang_xunjiabutton_click"),v={auto_open_from:getApp().globalData.auto_open_from,scene:getApp().globalData.scene,appName:"微信-汽车之家小程序",uuid:getApp().globalData.openid,__locationAuth:e.__locationAuth||0,__unAuthorized:l.__unAuthorized||0,latitude:l.latitude||0,longitude:l.longitude||0},v=JSON.stringify(v),x={data:{extend7:v,keyUserid:u.default.getUser()?u.default.getUser().userid:0,keyExt4:getApp().inquiryKeyExt4(),push_app_key:getApp().globalData.inquiryAppKey,key_supply_business_id:getApp().globalData.inquiryAppKeyId,key_phone:s,key_used_car_source_Id:p.id,detail_page_url:"/usedcar-package/pages/carinfo/index",source_id:4,key_inside_linkid_id:r,deviceid:getApp().globalData.openid,validcode:d,key_card_city_id:p.cid,key_order_cityid:l.cityid,key_name:"客户",key_used_car_business_id:p.dealerid||0,car_source_ids_other:g.filter((function(e){return e.checked})).map((function(e){return e.infoid})).join(","),v:f?"":"1"}},(w=getApp().inquiryPhoneEncrypted(s))&&(x.data.mobilePhoneEncrypted=w),t.prev=18,t.next=21,o.default.postUsedCarInquiry(x);case 21:(k=t.sent)&&0==k.returncode?(i.default.put(i.default.usedInquPhone,s),e.hideClick(),e.setData({isCodeBoxShow:!1,submitCode:""}),e.closePop(),wx.showToast({icon:"none",title:"询价成功"})):b(k.message||"询价失败"),t.next=28;break;case 25:t.prev=25,t.t0=t.catch(18),console.error(t.t0);case 28:case"end":return t.stop()}}),n,null,[[18,25]])})))()},focusClick:function(e){f&&clearTimeout(f),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)}),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})},blurClick:function(e){var t=this,n=e.currentTarget.dataset.value,a=e.detail.value;"submitPhone"===n&&11===a.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),f&&clearTimeout(f),f=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(f)}),1e3)},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},cinSubmitInfo:function(t){var n=this,a=t.currentTarget.dataset.value,i=t.detail.value,r=i.includes("*")?this.data.submitPhone.toString().substring(0,i.length):i.trim();this.setData(e({},a,r)),"submitPhone"===a&&((0,d.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:m(i.trim())},(function(){11===r.length&&n.isNeedCheckPhone()})))},clearSubmitInfo:function(t){var n=t.currentTarget.dataset.value;this.setData(e({},n,"")),"submitPhone"===n&&((0,d.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},showClick:function(e){var n=this;return a(t().mark((function i(){return t().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:n.setData({showInquiry:!0},a(t().mark((function a(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e){t.next=4;break}n.onLoadFunction(e),t.next=6;break;case 4:return t.next=6,n.getDefaultBaseData();case 6:case"end":return t.stop()}}),a)}))));case 1:case"end":return i.stop()}}),i)})))()},hideClick:function(){wx.hideKeyboard(),this.setData({showInquiry:!1})},yinsiTap:(0,s.default)((function(){wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent("https://m.che168.com/html/declaration202210.html"))})})),shengmingTap:(0,s.default)((function(){wx.navigateTo({url:"/view/series/inquiry/protection-statement"})})),checkSwitchTap:(0,s.default)((function(){this.setData({isReadPolicyChecked:!this.data.isReadPolicyChecked})}))}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/carinfo/Component/usedcar-consult/index.js'});require("usedcar-package/pages/carinfo/Component/usedcar-consult/index.js");$gwx13_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_9 || [];
function gz$gwx13_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'pageReady']],[[6],[[7],[3,'forwardInfo']],[3,'imgUrl']]])
Z([3,'usedcar'])
Z([[6],[[7],[3,'forwardInfo']],[3,'extInfo']])
Z([[2,'&&'],[[7],[3,'pageReady']],[[7],[3,'sharedata']]])
Z([3,'2sc'])
Z([3,'sharePoster'])
Z([[7],[3,'sharedata']])
Z([1,true])
Z([[7],[3,'backgroundColorTop']])
Z([3,'handlerGobackClick'])
Z(z[7])
Z([[2,'||'],[[7],[3,'textOpacity']],[1,0]])
Z([3,''])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageError']]],[[7],[3,'showTimeLine']]])
Z([[7],[3,'pageError']])
Z([3,'scrollHandle'])
Z([3,'cnt'])
Z([[7],[3,'scrollTop']])
Z([3,'previewImage'])
Z([[7],[3,'imageList']])
Z([a,[3,'cnt-box '],[[2,'?:'],[[2,'<='],[[6],[[6],[[7],[3,'someLike']],[3,'spulist']],[3,'length']],[1,0]],[1,'pad-top'],[1,'']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'someLike']],[3,'spulist']],[3,'length']],[1,0]])
Z([3,'talkprice'])
Z([[7],[3,'carInfo']])
Z(z[23])
Z([[7],[3,'report']])
Z([[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]])
Z(z[18])
Z(z[19])
Z([[2,'>'],[[6],[[7],[3,'recommendList']],[3,'length']],[1,0]])
Z([[7],[3,'linkid']])
Z([[7],[3,'recommendList']])
Z([3,'adunit-35ce62ff4f22289a'])
Z([[2,'!'],[[7],[3,'pageError']]])
Z([[7],[3,'showAsk']])
Z([[7],[3,'pageReady']])
Z(z[23])
Z([3,'usedInquiry'])
Z([[7],[3,'infoid']])
Z(z[30])
Z(z[21])
Z([3,'carSource'])
Z([[7],[3,'someLike']])
Z([3,'popConsult'])
Z(z[38])
Z([3,'popReportIntro'])
Z(z[38])
Z([3,'timelineClick'])
Z([3,'sharePopup'])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_9=true;
var x=['./usedcar-package/pages/carinfo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_9_1()
var bUB=_v()
_(r,bUB)
if(_oz(z,0,e,s,gg)){bUB.wxVkey=1
var cZB=_mz(z,'interactive-forward',['bizType',1,'extInfo',1],[],e,s,gg)
_(bUB,cZB)
}
var oVB=_v()
_(r,oVB)
if(_oz(z,3,e,s,gg)){oVB.wxVkey=1
var h1B=_mz(z,'poster',['bizType',4,'id',1,'sharedata',2],[],e,s,gg)
_(oVB,h1B)
}
var o2B=_mz(z,'app-navigation',['back',7,'background',1,'bindback',2,'home',3,'textOpacity',4,'title',5],[],e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,13,e,s,gg)){c3B.wxVkey=1
}
c3B.wxXCkey=1
_(r,o2B)
var xWB=_v()
_(r,xWB)
if(_oz(z,14,e,s,gg)){xWB.wxVkey=1
var o4B=_n('page-nodata')
_(xWB,o4B)
}
else{xWB.wxVkey=2
var l5B=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',15,'class',1,'scrollTop',2],[],e,s,gg)
var a6B=_mz(z,'Banner',['bind:preview',18,'list',1],[],e,s,gg)
_(l5B,a6B)
var t7B=_n('view')
_rz(z,t7B,'class',20,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,21,e,s,gg)){e8B.wxVkey=1
}
var oBC=_mz(z,'BasicInfo',['bind:openInquiryDialog',22,'info',1],[],e,s,gg)
_(t7B,oBC)
var fCC=_n('Archives')
_rz(z,fCC,'info',24,e,s,gg)
_(t7B,fCC)
var b9B=_v()
_(t7B,b9B)
if(_oz(z,25,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(t7B,o0B)
if(_oz(z,26,e,s,gg)){o0B.wxVkey=1
var cDC=_mz(z,'CarImage',['bind:preview',27,'list',1],[],e,s,gg)
_(o0B,cDC)
}
var xAC=_v()
_(t7B,xAC)
if(_oz(z,29,e,s,gg)){xAC.wxVkey=1
}
var hEC=_mz(z,'Recommend',['linkid',30,'list',1],[],e,s,gg)
_(t7B,hEC)
var oFC=_n('ad-wx-banner')
_rz(z,oFC,'unitId',32,e,s,gg)
_(t7B,oFC)
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
o0B.wxXCkey=3
xAC.wxXCkey=1
_(l5B,t7B)
_(xWB,l5B)
}
var oXB=_v()
_(r,oXB)
if(_oz(z,33,e,s,gg)){oXB.wxVkey=1
var cGC=_v()
_(oXB,cGC)
if(_oz(z,34,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oXB,oHC)
if(_oz(z,35,e,s,gg)){oHC.wxVkey=1
var lIC=_mz(z,'used-inquiry',['carInfo',36,'id',1,'infoid',2,'linkid',3],[],e,s,gg)
_(oHC,lIC)
}
cGC.wxXCkey=1
oHC.wxXCkey=1
oHC.wxXCkey=3
}
var aJC=_n('app-guide-addrule')
_(r,aJC)
var fYB=_v()
_(r,fYB)
if(_oz(z,40,e,s,gg)){fYB.wxVkey=1
var tKC=_mz(z,'pop-carsource',['id',41,'someLike',1],[],e,s,gg)
_(fYB,tKC)
}
var eLC=_mz(z,'usedcar-consult',['id',43,'infoid',1],[],e,s,gg)
_(r,eLC)
var bMC=_mz(z,'pop-reportintro',['id',45,'infoid',1],[],e,s,gg)
_(r,bMC)
var oNC=_mz(z,'app-share-popup',['bind:timeline',47,'id',1],[],e,s,gg)
_(r,oNC)
var xOC=_mz(z,'app-privacy-setting',['bind:agree',49,'id',1],[],e,s,gg)
_(r,xOC)
bUB.wxXCkey=1
bUB.wxXCkey=3
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
fYB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/carinfo/index.wxml'] = [$gwx13_XC_9, './usedcar-package/pages/carinfo/index.wxml'];else __wxAppCode__['usedcar-package/pages/carinfo/index.wxml'] = $gwx13_XC_9( './usedcar-package/pages/carinfo/index.wxml' );
	;__wxRoute = "usedcar-package/pages/carinfo/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/carinfo/index.js";define("usedcar-package/pages/carinfo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var i=g(require("../../../utils/cache/cacheutil.js")),r=g(require("../../../utils/debounce.js")),n=g(require("../../../utils/throttle.js")),s=g(require("../../../requests/request.js")),o=g(require("../../../service/location.js")),c=g(require("../../../utils/dayjs.js")),d=g(require("../../../service/getWxPhone")),l=g(require("../../../service/history.js")),p=require("../../../service/getWxCode.js"),u=require("../../../service/complex/activity-helper.js"),h=require("../../../utils/usedcarStaParam.js");function g(e){return e&&e.__esModule?e:{default:e}}var f,m=require("../../../utils/util.js"),_=getApp().globalData,v=_.isIphoneX,w=_.navigationBarHeight,y=_.windowHeight;Page({data:{isIphoneX:v,navigationBarHeight:w,windowHeight:y,showTimeLine:!0,pageReady:!1,pageError:!1,rateOpacity:0,navOpacity:0,scrollTopNow:0,showBackTop:!1,scrollTop:0,tabActiveIndex:1,carInfo:{},dealerinfo:{},recommendList:[],someCarList:[],imageList:[],tabBlockTopValue:[],tabClickStatus:!1,myPhone:"",myPhoneAuth:!1,shareIcon:"https://z.autoimg.cn/miniprogram_service/wxapp/car/usedcar/icon-share.png",shareBlackIcon:"https://z.autoimg.cn/miniprogram_service/wxapp/car/usedcar/icon-share-black.png",forwardInfo:{imageUrlResult:"https://z.autoimg.cn/miniprogram_service/wxapp/share/app/share_default.png"},someLike:{spulist:[],recommendspulist:[]},report:null,showAsk:!1,sharedata:null},onLoad:function(e){if(getApp().globalCurrentPageStatus())getApp().globalCutOutShareAction(this);else{getApp().ah_stat().Event.stat("evt","pv","auto_mini_usedcar_detail_pv",{seriesid:e.seriesid||0,objectid:e.id}),this._prePos=0,this.__scrollTo=(0,n.default)(this._scrollTo,150,{});var t=e.linkid||"";this.options=e,this.getUsedInfo(e.id),this.getSomeLike(e.id),this.getPhoneNumber(e.id);var a=[];getCurrentPages().map((function(e){a.push(e.route)})),t||(t="xs_wxapp_9999999999_WXQCZJXCXXCESCGDTJXC_0000_piWaDmHO",a.includes("pages/usedcar/index")?t="xs_wxapp_9999999999_WXQCZJSYESCMJK_0000_NxtRgJs9":a.includes("pages/newcar/index")&&(t="xs_wxapp_9999999999_WXQCZJSYXCMJK_0000_graUJRby")),this.setData({linkid:t,infoid:e.id}),d.default.init()}},onReady:function(){this.setData({pageReady:!0}),this.getReport(this.data.infoid),(0,u.completeTaskClick)(this,11),getApp().globalIsPc()&&this.setData({showTimeLine:!1})},onShow:function(){getApp().ah_stat().pvBegin("ershouche_detail_pv");var e=wx.getStorageSync(i.default.USERPHONE);if(e&&e.data)this.setData({myPhone:e.data});else{var t=wx.getStorageSync("getWxUserPhoneAuth");(0,c.default)().isSame(t,"day")&&this.setData({myPhone:1})}},onHide:function(){var e=this.data.carInfo,t=e.id,a=e.dealerid,i=e.seriesid,r=e.spedid;getApp().ah_stat().pvEnd("ershouche_detail_pv",{seriesid:i,spedid:r,infoid:t,dealerid:a})},onUnload:function(){var e=this.data.carInfo,t=e.id,a=e.dealerid,i=e.seriesid,r=e.spedid;getApp().ah_stat().pvEnd("ershouche_detail_pv",{seriesid:i,spedid:r,infoid:t,dealerid:a}),wx.removeStorage({key:"usedCarFeedList"})},onShareTimeline:function(){var e=this.options,t=this.data,a=t.forwardInfo,i=t.imageList,r="";i.length>0&&(r=i[0]);var n=m.setQueryParam(e).replace("?",""),s=a.title?a.title:"";return getApp().globalShareAction({imageUrl:a.imgUrl&&"-1"!=a.imgUrl?r:a.imageUrlResult,title:s,query:n})},onShareAppMessage:function(){var e=this.data.forwardInfo,t=e.title?e.title:"",a=getApp().globalIsPc()&&e.imgUrl;return getApp().globalShareAction({title:t,imageUrl:a?e.imgUrl:e.imageUrlResult,path:"/usedcar-package/pages/carinfo/index?id=".concat(this.options.id,"&linkid=").concat(this.data.linkid)})},scrollHandle:function(e){this.__scrollTo&&this.__scrollTo(e)},_scrollTo:function(e){var t=e.detail.scrollTop,a=this.data,i=a.windowHeight,r=a.showBackTop;2*t-i>=0?r||this.setData({showBackTop:!0}):r&&this.setData({showBackTop:!1}),this._prePos<t?this.data.showAsk&&this.setData({showAsk:!1}):this.data.showAsk||t>0&&this.setData({showAsk:!0}),this._prePos=t;var n=this.data.navigationBarHeight,s=(t-n)/n,o=s<=0?0:s<1?s:1;if(!(1===this.data.rateOpacity&&s>1||0===this.data.rateOpacity&&s<0)){var c=1==o||0==o?o:o.toFixed(1);this.setData({rateOpacity:o,backgroundColorTop:"rgba(255,255,255,".concat(c,")"),textOpacity:c})}},goTopTap:function(){this.setData({scrollTop:0})},openInquiryDialog:function(e){var t=e.currentTarget.dataset.eventid;t&&getApp().ah_stat().Event.stat("evt","click",t),this.showUsedInquiry()},showUsedInquiry:function(){this.selectComponent("#usedInquiry").showClick()},getUsedInfo:function(i){var r=this;return a(e().mark((function a(){var n,o,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n={data:{info_id:i}},o={},e.prev=2,e.next=5,s.default.getUsedCarInfo(n);case 5:o=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.next=12,(0,h.staParam)();case 12:c=e.sent,d={data:t({infoid:i,_appid:"2sc.m"},c)},s.default.getUsedCarInfoNew(d).then((function(e){if(e&&0==e.returncode&&e.result){var t,a=e.result,i=[];1===a.isnewcar&&i.push("2年4万公里"),0===a.transfercount&&i.push("0次过户"),1===a.istop&&i.push("顶级配置"),a.isbrandcar&&a.isbrandcar>0&&i.push("4S店直卖"),1==a.haswarranty&&i.push("原厂质保期内"),1===a.islatestcar&&i.push("新上车源");try{a.imageurl=a.imageurl.replace(/.webp$/gi,""),a.piclist=a.piclist.map((function(e){return e.replace(/.webp$/gi,"")}))}catch(e){}t={carname:a.carname,price:a.price,newcarprice:o.result&&o.result.newcarprice?o.result.newcarprice.newcarprice:"",iscontainfe:a.iscontainfe,referenceprice:o.result&&o.result.usedcarassess?o.result.usedcarassess.referenceprice:"",tags:i,firstregdate:a.firstregdate,mileage:a.mileage,environmental:a.environmental,displacement:a.displacement,drivingmode:a.drivingmode,gearbox:a.gearbox,fuelname:a.fuelname,transfercount:a.transfercount,countyname:a.countyname,publicdate:a.publicdate,caraddress:a.dealerinfo.address,seriesid:a.seriesid,specid:a.specid,seriesname:a.seriesname,cname:a.cname,linktype:a.linktype,cid:a.cid,dealerid:a.dealerinfo.dealerid,salename:a.dealerinfo.dealername,dealerLogo:a.dealerinfo.logo,id:a.infoid,imageurl:a.imageurl,brandpinyin:o.result?o.result.car_info.brandpinyin:"",seriespinyin:o.result?o.result.car_info.seriespinyin:"",displayopts:a.options.displayopts};var n=r.getShareAppData(t,a.piclist);r.setData({imageList:a.piclist,carInfo:t,forwardInfo:n},(function(){r.setShareAppData(t),r.getUsedCarRecommend(t),r.observerInquiry(),l.default.put("usedcar",t.seriesid,"/usedcar-package/pages/carinfo/index?id=".concat(t.seriespinyin,"&linkid=xs_wxapp_9999999999_WXQCZJSYXCMJK_0000_graUJRby"),{brandpinyin:t.brandpinyin,seriespinyin:t.seriespinyin,seriesid:t.seriesid,seriesname:t.seriesname,specid:t.specid,specname:t.carname,specprice:t.price,specimg:t.imageurl})}))}else r.setData({pageError:!0})})).catch((function(e){console.error(e),r.setData({pageError:!0}),wx.hideToast()}));case 15:case"end":return e.stop()}}),a,null,[[2,8]])})))()},initTag:function(e){var t=[];return 1===e.isnewcar&&t.push("2年4万公里"),e.isnewcar&&t.push("0次过户"),1===e.istop&&t.push("顶级配置"),e.isbrand&&e.isbrand>0&&t.push("4S店直卖"),1==e.haswarranty&&t.push("原厂质保期内"),1===e.islatestcar&&t.push("新上车源"),t},getSomeLike:function(e){var t=this,a={data:{infoid:e,_appid:"2sc.m"}};s.default.getRecommendUsedCarList(a).then((function(e){if(e&&0==e.returncode&&e.result){var a=e.result.recommend_car_list;a.recommendspulist=a.recommendspulist.map((function(e){return e.tags=t.initTag(e),e})),a.spulist=a.spulist.map((function(e){return e.tags=t.initTag(e),e})),t.setData({someLike:a})}}))},getReport:function(e){var t=this,a={data:{infoid:e,_appid:"2sc.m"}};s.default.getUsedCarExtInfo(a).then((function(e){if(e&&0==e.returncode&&e.result){var a=e.result.costperforanaly;t.setData({report:{totalscore:a.totalscore,agescore:a.agescore,milagescore:a.milagescore,hotscore:a.hotscore,tips:a.highlightcontent,map:e.result.map}})}}))},getUsedCarRecommend:function(e){var t=this;o.default.getArea().then((function(a){var i={data:{info_id:e.id,cid:a.cityid,price:e.price,seriesid:e.seriesid}};s.default.getUsedCarRecommend(i).then((function(e){e&&0==e.returncode&&t.setData({recommendList:e.result.guess_like_car_list.list})})).catch((function(e){console.error(e),wx.hideToast()}))}))},getPhoneNumber:function(){var e=this;s.default.getSwitchStatusForUsedCar({data:{}}).then((function(t){0===t.returncode&&e.setData({myPhoneAuth:t.result.wxAuthorization})}))},previewImage:function(e){var t=e.detail;t>=this.data.imageList.length&&(t=this.data.imageList.length-1);var a=this.options,i=a.id,r=a.linkid;wx.navigateTo({url:"/usedcar-package/pages/preview/index?id=".concat(i,"&current=").concat(t,"&linkid=").concat(r)})},callDealerPhone:(f=a(e().mark((function a(i){var r,n,o,c=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log(i,"ev",this.data.myPhone,this.data.myPhoneAuth),r=this.data.carInfo,(n=i.currentTarget.dataset.pos)&&"report"==n&&getApp().ah_stat().Event.stat("evt","click","auto_second_detail_anal_seek_click"),wx.showLoading({title:"请稍后"}),e.next=7,(0,h.staParam)();case 7:o=e.sent,s.default.getUsedCarPhoneNumber({data:t({_appid:"2scapp.ios",fromtype:"6",adfrom:"0",uniqueid:getApp().globalData.openid,sessionid:getApp().globalData.openid,infoid:r.id,sourceid:102,detailpageurl:"usedcar-package/pages/carinfo/index?sourcename=auto_wxapp"},o)}).then((function(e){if(wx.hideLoading(),0===e.returncode){var t=e.result.xnumber;c.callAction(t)}else wx.showToast({icon:"none",title:"获取失败，请重新获取！"})})).catch((function(e){console.error(e),wx.hideLoading(),wx.showToast({icon:"none",title:"获取失败，请重新获取！"})}));case 9:case"end":return e.stop()}}),a,this)}))),function(e){return f.apply(this,arguments)}),callAction:function(i){var r,n=this.data,o=n.carInfo,c=n.myPhone;getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):wx.makePhoneCall({phoneNumber:i,success:(r=a(e().mark((function a(r){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().ah_stat().Event.stat("evt","click","ershouche_call_click",{infoId:o.id||0,cityId:o.cid||0,seriesId:o.seriesid||0,specId:o.specid||0,carName:o.carname||"",dealerId:o.dealerid||0,dealerPhone:i||0,userName:"客户",userPhone:1===c?0:c})}catch(e){console.error(e)}return e.next=3,(0,h.staParam)();case 3:n=e.sent,s.default.callRecordCallback({data:t({infoid:o.id||0},n)});case 5:case"end":return e.stop()}}),a)}))),function(e){return r.apply(this,arguments)}),fail:function(e){console.error(e);try{getApp().ah_stat().Event.stat("evt","click","ershouche_call_click")}catch(e){console.warn(e)}}})},bindgetphonenumber:function(e){var t=this,a=e.currentTarget.dataset.pos;if(a&&"report"==a&&getApp().ah_stat().Event.stat("evt","click","auto_second_detail_anal_seek_click"),e.detail.iv){!function(e){try{wx.setStorageSync("getWxUserPhoneAuth",(0,c.default)())}catch(e){console.warn(e)}e.setData({myPhone:1})}(this),wx.showLoading();var r={data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}};d.default.getMobileNumber(r).then((function(e){wx.hideLoading(),t.setData({myPhone:e},(function(){t.callDealerPhone(),i.default.put(i.default.USERPHONE,e,-1)}))})).catch((function(e){console.error(e),wx.hideLoading(),t.callDealerPhone()}))}else;},observerInquiry:function(){var e=this.data,t=e.carInfo,a=t.seriesid,i=t.specid,r=e.linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:r,seriesid:a,specid:i})},getShareAppData:function(e,t){return{title:"二手车 "+e.carname+" "+e.price+"万",imgUrl:e.imageurl,imageUrlResult:e.imageurl,extInfo:{imgUrl:e.imageurl,newcarprice:e.newcarprice,minPrice:e.price,cname:e.cname,tags:e.tags.filter((function(e,t){return t<3})),imgCount:t?t.length:0,mileage:e.mileage}}},openPop:function(e){var t=e.currentTarget.dataset.type;if(t){var a=this.selectComponent(t);try{if("#popConsult"==t){var i=e.currentTarget.dataset.dindex,r=e.currentTarget.dataset.artindex;if(2==i){var n="auto_second_detail_cutprice_click";1==r?n="auto_second_detail_condition_click":2==r?n="auto_second_detail_report_click":3==r&&(n="auto_second_detail_expert_click"),getApp().AH_STAT.Event.stat("evt","click",n)}else 1==i&&getApp().AH_STAT.Event.stat("evt","click","auto_second_detail_info_seek_click");a.setData({dindex:i,artindex:r||0,carInfo:this.data.carInfo,linkid:this.data.linkid}),a.init()}a.showPop()}catch(e){console.log(e)}}},jumpToUsedCar:function(e){var t=e.currentTarget.dataset.carid;wx.redirectTo({url:"/usedcar-package/pages/carinfo/index?id="+t})},talkprice:function(){this.openInquiryDialog({currentTarget:{dataset:{eventid:"xs_wxapp_9999999999_WXQCZJXCXESCTBXJ_0000_0ALTivSd"}}})},moreConfigTap:function(){var e=this.data.carInfo,t=e.seriesid,a=e.specid,i=e.id,r=e.cid,n=e.cname;getApp().AH_STAT.Event.stat("evt","click","auto_second_detail_info_confige_click"),wx.navigateTo({url:"/usedcar-package/pages/config/index?info_id=".concat(i,"&specid=").concat(a,"&seriesid=").concat(t,"&cityid=").concat(r,"&cityname=").concat(n,"&type=2")})},jumpToReport:(0,r.default)((function(){wx.navigateTo({url:"/usedcar-package/pages/report/index?infoid=".concat(this.data.infoid)})}),300),setShareAppData:function(e){var t=this,a=e.imageurl,i=e.price,r=e.newcarprice,n=e.firstregdate,s=e.mileage,o=e.transfercount,c=e.cname,d=e.carname;try{var l;l=[{name:"上牌时间",value:n},{name:"表显里程",value:s+"万公里"},{name:"过户次数",value:o+"次"},{name:"牌照地",value:c}];var u={seriesName:"二手车 "+d,imgUrl:a.replace(".webp",""),price:i,newcarprice:r,imgLen:this.data.imageList.length,playbillConf:l};(0,p.getWxCodeByUrl)("usedcar-package/pages/carinfo/index","id=".concat(this.data.infoid)).then((function(e){u.codeImg=e,t.setData({sharedata:u})}))}catch(e){console.log(e)}},shareClick:function(){this.selectComponent("#sharePopup").show()},timelineClick:(0,r.default)((function(){var e=this.selectComponent("#sharePoster");e?e.handlePoster():wx.showToast({icon:"none",title:"生成海报失败"})}),300)});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/carinfo/index.js'});require("usedcar-package/pages/carinfo/index.js");$gwx13_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_10 || [];
function gz$gwx13_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getReloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'page__box'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([1,true])
Z(z[5])
Z([3,''])
Z([[2,'!'],[[7],[3,'isempty']]])
Z([[2,'=='],[[7],[3,'curTab']],[1,1]])
Z([3,'daScroll'])
Z([1,false])
Z([3,'archives-cont'])
Z(z[5])
Z([[2,'>'],[[6],[[6],[[7],[3,'carInfo']],[3,'displayopts']],[3,'length']],[1,0]])
Z([[2,'=='],[[7],[3,'curTab']],[1,2]])
Z([[7],[3,'showAsk']])
Z(z[15])
Z([3,'暂无配置信息'])
Z([3,'usedInquiryId'])
Z([3,'popConsult'])
Z([[7],[3,'infoid']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_10=true;
var x=['./usedcar-package/pages/config/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_10_1()
var fQC=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,fQC)
var cRC=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var oTC=_mz(z,'app-navigation',['back',5,'home',1,'title',2],[],e,s,gg)
_(cRC,oTC)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,8,e,s,gg)){hSC.wxVkey=1
var cUC=_v()
_(hSC,cUC)
if(_oz(z,9,e,s,gg)){cUC.wxVkey=1
var aXC=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',10,'bounces',1,'class',2,'enhanced',3],[],e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,14,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(cUC,aXC)
}
else if(_oz(z,15,e,s,gg)){cUC.wxVkey=2
}
var oVC=_v()
_(hSC,oVC)
if(_oz(z,16,e,s,gg)){oVC.wxVkey=1
}
var lWC=_v()
_(hSC,lWC)
if(_oz(z,17,e,s,gg)){lWC.wxVkey=1
}
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
}
else{hSC.wxVkey=2
var eZC=_n('list-nodata')
_rz(z,eZC,'text',18,e,s,gg)
_(hSC,eZC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
_(r,cRC)
var b1C=_n('used-inquiry')
_rz(z,b1C,'id',19,e,s,gg)
_(r,b1C)
var o2C=_mz(z,'usedcar-consult',['id',20,'infoid',1],[],e,s,gg)
_(r,o2C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/config/index.wxml'] = [$gwx13_XC_10, './usedcar-package/pages/config/index.wxml'];else __wxAppCode__['usedcar-package/pages/config/index.wxml'] = $gwx13_XC_10( './usedcar-package/pages/config/index.wxml' );
	;__wxRoute = "usedcar-package/pages/config/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/config/index.js";define("usedcar-package/pages/config/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=d(require("../../../requests/request.js")),i=d(require("../../../service/location.js")),o=d(require("../../../service/getWxPhone")),s=d(require("../../../utils/debounce")),c=require("../../../utils/usedcarStaParam.js");function d(e){return e&&e.__esModule?e:{default:e}}var u,l="4|127|1837|0|205531|304604";Page({data:{show:!1,currentName:"",scrollData:[],currentTop:0,specInfo:{state:0,spcid:0,seriesid:0},cityInfo:[],config:[],networkAwait:!0,networkFailed:!1,isempty:!1,isScroll:!0,curTab:1,showAsk:!1,carInfo:null,isDirClicj:!1,myPhone:"",myPhoneAuth:!1},onLoad:function(e){var t=this,r=e.state,i=e.seriesid,o=e.specid,s=e.cityid,c=e.cityname,d=e.info_id;try{getApp().AH_STAT.Event.stat("evt","pv","auto_mini_spec_config_pv",e),r>=10&&r<=30&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:l,seriesid:i,specid:o,info_id:d}),this.setData({specInfo:{seriesid:i||0,specid:o||0,state:r||0,info_id:d||0},cityInfo:{cityid:s||110100,cityname:c||"北京"},curTab:e.type?e.type:2},a(n().mark((function e(){return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s||c){e.next=3;break}return e.next=3,t.getCity();case 3:if(2!=t.data.curTab){e.next=9;break}return e.next=6,t.getConfig();case 6:t.getUsedInfo(d),e.next=10;break;case 9:t.getUsedInfo(d);case 10:return e.next=12,t.getSpecInfo();case 12:case"end":return e.stop()}}),e)}))))}catch(e){console.log(e)}this._daprePos=0,this._prePos=0},onReady:function(){},onShow:function(){},daScroll:function(e){var t=e.detail.scrollTop;this._daprePos<t?this.data.showAsk&&this.setData({showAsk:!1}):this.data.showAsk||t>0&&this.setData({showAsk:!0}),this._daprePos=t},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onScrollView:function(e){var t=e.detail.scrollTop,n=this.data,a=n.scrollData,r=n.config;if(this.data.isScroll){this._prePos<t?this.data.showAsk&&this.setData({showAsk:!1}):this.data.showAsk||this.setData({showAsk:!0}),this._prePos=t;for(var i=0,o=0;o<=a.length;o++){if(i=o,t>=(a[o-1]?a[o-1]:0)&&t<a[o])break}i!=this.data.curConfigIndex&&this.setData({curConfigIndex:i,dirRoot:"config_"+i,currentName:r[i].name})}else this._prePos=t},getCity:function(){var e=this;return a(n().mark((function t(){return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,i.default.getArea().then((function(t){e.setData({cityInfo:t})}));case 2:case"end":return t.stop()}}),t)})))()},getConfig:function(){var e=this;return a(n().mark((function t(){var a,i,o,s;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.specInfo.info_id,t.prev=1,t.next=4,r.default.getUsedCarConfig({data:{infoid:a,_appid:"2sc.m"}});case 4:if(0===(i=t.sent).returncode||i.result){t.next=7;break}throw i;case 7:if(o=[],0!==(s=i.result||[]).length){t.next=12;break}return e.setData({isempty:!0,networkAwait:!1,networkFailed:!1}),t.abrupt("return");case 12:s.forEach((function(e){e.data.forEach((function(e){e.content=e.content.replace(/\n/g,"<br>")})),o.push({name:e.title,params:e.data})})),e.setData({config:o,curConfigIndex:0,currentName:o[0].name,networkAwait:!1,networkFailed:!1},(function(){setTimeout((function(){var t=[];wx.createSelectorQuery().selectAll(".config__list").boundingClientRect((function(n){n.length&&(n.forEach((function(e,n){var a=t[n-1]?t[n-1]:0;t.push(a+e.height)})),e.data.scrollData=t)})).exec()}),600)})),t.next=20;break;case 16:t.prev=16,t.t0=t.catch(1),console.log(t.t0),e.setData({networkAwait:!1,networkFailed:!0});case 20:case"end":return t.stop()}}),t,null,[[1,16]])})))()},getSpecInfo:function(){var e=this;return a(n().mark((function a(){var i,o,s,c,d,u,l,f;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=e.data,o=i.cityInfo.cityid,s=i.specInfo,n.prev=1,n.next=4,r.default.getSpecInfoquick({data:{specId:s.specid,cityid:o}});case 4:0==(c=n.sent).returncode&&(d=c.result,u=d.seriesname,l=d.specname,f=d.whiteimg,e.setData({specInfo:t(t({},s),{},{specname:u+" "+l,logo:f})})),n.next=11;break;case 8:n.prev=8,n.t0=n.catch(1),console.log(n.t0);case 11:case"end":return n.stop()}}),a,null,[[1,8]])})))()},callDealerPhone:(u=a(n().mark((function e(){var a,i,o=this;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data.carInfo,e.next=3,(0,c.staParam)();case 3:i=e.sent,r.default.getUsedCarPhoneNumber({data:t({_appid:"2scapp.ios",fromtype:"6",adfrom:"0",uniqueid:getApp().globalData.openid,sessionid:getApp().globalData.openid,infoid:a.id,sourceid:102,detailpageurl:"usedcar-package/pages/config/index?sourcename=auto_wxapp"},i)}).then((function(e){if(0===e.returncode){var t=e.result.xnumber;o.getPhoneNumber(t)}else wx.showToast({icon:"none",title:"获取失败，请重新获取！"})})).catch((function(e){wx.hideLoading(),wx.showToast({icon:"none",title:"获取失败，请重新获取！"})}));case 5:case"end":return e.stop()}}),e,this)}))),function(){return u.apply(this,arguments)}),bindgetphonenumber:function(e){var t=this;if(e.detail.iv){!function(e){try{wx.setStorageSync("getWxUserPhoneAuth",dayjs())}catch(e){console.warn(e)}e.setData({myPhone:1})}(this),wx.showLoading();var n={data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}};o.default.getMobileNumber(n).then((function(e){wx.hideLoading(),t.setData({myPhone:e},(function(){t.callDealerPhone(),Cache.put(Cache.USERPHONE,e,-1)}))})).catch((function(e){wx.hideLoading(),t.callDealerPhone()}))}else;},configNavItemTap:(0,s.default)((function(e){var t=this,n=e.currentTarget.dataset,a=n.name,r=n.index,i=this.data.scrollData;this.data.isScroll=!1,this.setData({show:!1,showAsk:!1,currentName:a,currentTop:i[r-1]?i[r-1]:0,curConfigIndex:r,dirRoot:""},(function(){setTimeout((function(){t.data.isScroll=!0}),300)}))}),300),inquiryTap:function(){var e=this.data.specInfo.info_id;try{getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:l})}catch(e){console.error(e)}this.selectComponent("#usedInquiryId").showClick({infoid:e,linkid:l})},getPhoneNumber:function(e){var i,o=this;getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):(wx.makePhoneCall({phoneNumber:e,success:(i=a(n().mark((function e(a){var i;return n().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,(0,c.staParam)();case 2:i=e.sent,r.default.callRecordCallback({data:t({infoid:o.data.carInfo.id||0},i)});case 4:case"end":return e.stop()}}),e)}))),function(e){return i.apply(this,arguments)})}),getApp().ah_stat().Event.stat("evt","click","ershouche_call_click",{id:e}))},changeNav:function(e){var t=e.currentTarget.dataset.index;t!=this.data.curTab&&(this.data.config.length||this.getConfig(),this._prePos=0,this._daprePos=0,this.setData({showAsk:!1,curTab:t}))},openPop:function(e){var t=e.currentTarget.dataset.type;if(t){var n=this.selectComponent(t);try{if("#popConsult"==t){var a=e.currentTarget.dataset.dindex,r=this.data.specInfo,i=e.currentTarget.dataset.artindex;n.setData({dindex:a,artindex:i||0,carInfo:{id:r.info_id,seriesid:r.seriesid,cid:this.data.cityInfo.cityid,dealerid:0},linkid:l}),n.init()}n.showPop()}catch(e){console.log(e)}}},getUsedInfo:function(t){var i=this;return a(n().mark((function a(){var o,s,c;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o={data:{info_id:t}},s={},n.prev=2,n.next=5,r.default.getUsedCarInfo(o);case 5:s=n.sent,n.next=10;break;case 8:n.prev=8,n.t0=n.catch(2);case 10:c={data:{infoid:t,_appid:"2sc.m"}},r.default.getUsedCarInfoNew(c).then((function(t){if(t&&0==t.returncode&&t.result){var n=t.result,a=n.options.displayopts||[];n.options.moreoptions.forEach((function(e){e.opts&&(a=a.concat(e.opts))}));var r=e(new Map(a.map((function(e){return[e.optionname,e]}))).values()),o={carname:n.carname,price:n.price,newcarprice:s.result&&s.result.newcarprice?s.result.newcarprice.newcarprice:"",iscontainfe:n.iscontainfe,referenceprice:n.referenceprice,firstregdate:n.firstregdate,mileage:n.mileage,environmental:n.environmental,displacement:n.displacement,drivingmode:n.drivingmode,gearbox:n.gearbox,fuelname:n.fuelname,transfercount:n.transfercount,countyname:s.result?s.result.car_info.countyname:"",publicdate:n.publicdate,caraddress:n.dealerinfo.address,seriesid:n.seriesid,specid:n.specid,cname:n.cname,linktype:n.linktype,cid:n.cid,dealerid:n.dealerinfo.dealerid,salename:n.dealerinfo.dealername,dealerLogo:n.dealerinfo.logo,id:n.infoid,imageurl:n.imageurl,brandpinyin:n.brandpinyin,seriespinyin:n.seriespinyin,displayopts:r,colorname:n.colorname,carusename:n.carusename,examine:n.examine,insurance:n.insurance,movein_environmental_content:n.movein_environmental_content,flowmode:n.flowmode,firstregyear:n.firstregyear,levelname:n.levelname,setcount:n.setcount};i.setData({"specInfo.dealerid":n.dealerinfo.dealerid,carInfo:o,networkAwait:!1,networkFailed:!1})}})).catch((function(e){i.setData({networkAwait:!1,networkFailed:!1})}));case 12:case"end":return n.stop()}}),a,null,[[2,8]])})))()}});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/config/index.js'});require("usedcar-package/pages/config/index.js");$gwx13_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_11 || [];
function gz$gwx13_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([a,[[7],[3,'seriesname']],[3,' '],[[7],[3,'specname']]])
Z([3,'onReaload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'cnt'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'subSwitchClick'])
Z([[7],[3,'subCurrentTab']])
Z([[7],[3,'subSwitchTabs']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[6],[[7],[3,'usedCarInfo']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'暂无二手车数据'])
Z([[6],[[7],[3,'usedCarInfo']],[3,'list']])
Z([3,'dealerId'])
Z([[6],[[7],[3,'item']],[3,'specid']])
Z([3,'clickTodetail'])
Z([3,'clickInquiry'])
Z([[7],[3,'item']])
Z([[2,'>='],[[6],[[6],[[7],[3,'usedCarInfo']],[3,'list']],[3,'length']],[1,5]])
Z([[2,'||'],[[7],[3,'pageEnd']],[[7],[3,'specid']]])
Z([3,'usedInquiryId'])
Z([[7],[3,'fasle']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_11=true;
var x=['./usedcar-package/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_11_1()
var o4C=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o4C)
var f5C=_mz(z,'pageLoading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,f5C)
var c6C=_mz(z,'view',['class',6,'hidden',1],[],e,s,gg)
var o8C=_mz(z,'app-subtab-list',['bind:change',8,'current',1,'items',2],[],e,s,gg)
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,11,e,s,gg)){h7C.wxVkey=1
var c9C=_n('listNodata')
_rz(z,c9C,'text',12,e,s,gg)
_(h7C,c9C)
}
else{h7C.wxVkey=2
var lAD=_v()
_(h7C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_v()
_(bED,xGD)
if(_oz(z,15,eDD,tCD,gg)){xGD.wxVkey=1
var oHD=_mz(z,'usedcar',['bind:click',16,'bind:inquiry',1,'itemdata',2],[],eDD,tCD,gg)
_(xGD,oHD)
}
else{xGD.wxVkey=2
}
xGD.wxXCkey=1
xGD.wxXCkey=3
return bED
}
lAD.wxXCkey=4
_2z(z,13,aBD,e,s,gg,lAD,'item','index','dealerId')
var o0C=_v()
_(h7C,o0C)
if(_oz(z,19,e,s,gg)){o0C.wxVkey=1
var fID=_n('listLoading')
_rz(z,fID,'isEnd',20,e,s,gg)
_(o0C,fID)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
}
h7C.wxXCkey=1
h7C.wxXCkey=3
h7C.wxXCkey=3
_(r,c6C)
var cJD=_mz(z,'used-inquiry',['id',21,'safeArea',1],[],e,s,gg)
_(r,cJD)
var hKD=_mz(z,'app-privacy-setting',['bind:agree',23,'id',1],[],e,s,gg)
_(r,hKD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/list/index.wxml'] = [$gwx13_XC_11, './usedcar-package/pages/list/index.wxml'];else __wxAppCode__['usedcar-package/pages/list/index.wxml'] = $gwx13_XC_11( './usedcar-package/pages/list/index.wxml' );
	;__wxRoute = "usedcar-package/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/list/index.js";define("usedcar-package/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),i=r(require("../../../service/location.js")),t=r(require("../../../requests/request.js")),a=r(require("../../../utils/debounce.js")),n=r(require("../../../utils/util.js")),s=require("./data.js");function r(e){return e&&e.__esModule?e:{default:e}}var o=getApp().globalData.navigationBarHeight;function d(i){i.setData({pageLoading:!0});var a=i.data,n=(a.pid,a.cityid),s=a.seriesid,r=a.specid,o=a.subCurrentTab,d=a.usedCarInfo,c=d.pageindex,u=d.pagesize,l=d.list,p={data:{_appid:"miniprogram",orderid:o,seriesid:s,pageindex:c,pagesize:u,cityid:n}};r&&(p.data.specid=r,p.data.pagesize=30),t.default.getSeriesErshouList(p).then((function(t){if(0===t.returncode){var a=t.result.list;(a||[]).forEach((function(e){e.mark&&(e.mark=e.mark.replace(/\//g," / ")),e.submark&&(e.submark=e.submark.split(","))})),r&&a&&1==a.length&&(a=a.filter((function(e){return e.specid}))),c>1&&l.filter((function(e){return!e.specid})).length>0&&(a=a.filter((function(e){return e.specid}))),i.setData({"usedCarInfo.list":1===c?a:[].concat(e(l),e(a)),"usedCarInfo.pageindex":a.length<u?c:c+1,pageEnd:a.length<u,pageLoading:!1},(function(){i.erCarObserverInquiry(),1===c&&(wx.pageScrollTo({scrollTop:0,duration:0}),i.setData({networkAwait:!1,networkFailed:!1}))}))}else i.setData({networkAwait:!1,networkFailed:!1,pageLoading:!1,pageEnd:!0})})).catch((function(){i.setData({networkAwait:!1,networkFailed:!0,pageLoading:!1,pageEnd:!0})}))}Page({data:{navigationBarHeight:o,networkAwait:!0,networkFailed:!1,pageEnd:!1,pageLoading:!1,subSwitchTabs:s.submenu,subCurrentTab:"0",usedCarInfo:{pageindex:1,pagesize:10,list:[]}},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_usedcar_carlist_pv",{seriesid:e.seriesid||0}),this.options=e,i.default.getArea().then((function(e){t.setData({cityid:e.cityid,pid:e.provinceid},(function(){t.onReaload()}))}))},onReady:function(){},onReaload:function(){var e=this,i=this.options,t=i.seriesid,a=i.seriesname,n=i.specid,s=i.specname,r=i.linkid;this.data.linkid=r,this.setData({seriesid:t,seriesname:a||"汽车之家",specid:n||0,specname:s||"",networkAwait:!0,networkFailed:!1,pageLoading:!1,pageEnd:!1},(function(){d(e)}))},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var e=this.data,i=e.pageLoading,t=e.pageEnd;i||t||d(this)},onShareTimeline:function(){var e=this.options,i=this.data;return console.log(i),{imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_ershouche_icon.jpg",title:"汽车之家-这里有及时、全面、准确的二手车资讯",query:n.default.setQueryParam(e).replace("?","")}},onShareAppMessage:function(){var e=this.data,i=e.seriesid,t=e.seriesname;return getApp().globalShareAction({title:"汽车之家",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_ershouche_icon.jpg",path:"/usedcar-package/pages/list/index?seriesid=".concat(i,"&seriesname=").concat(t)})},subSwitchClick:(0,a.default)((function(e){var i=this,t=e.detail.key;this.setData({subCurrentTab:t,"usedCarInfo.pageindex":1},(function(){d(i)}))}),300),clickTodetail:(0,a.default)((function(e){var i=this.data.linkid,t=e.detail.infoid;wx.navigateTo({url:"/usedcar-package/pages/carinfo/index?id=".concat(t,"&linkid=").concat(i)}),this.options.specid?getApp().ah_stat().Event.stat("evt","click","chexing_ershouche_doufukuai_list_click",t):getApp().ah_stat().Event.stat("evt","click","ershouche_doufu_list_click",t)}),300),clickInquiry:(0,a.default)((function(e){var i=this.data.linkid,t=e.detail.infoid,a=e.currentTarget.dataset.index,n=this.selectComponent("#usedInquiryId");getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,position:a}),n.showClick({infoid:t,linkid:i})}),300),erCarObserverInquiry:function(){var e=this;this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({bottom:0}).observe(".usedItem",(function(i){if(0!=i.intersectionRatio){var t=i.dataset.index;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:e.data.linkid,position:t||0})}}))}});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/list/index.js'});require("usedcar-package/pages/list/index.js");$gwx13_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_12 || [];
function gz$gwx13_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,''])
Z([3,'#fff;'])
Z(z[0])
Z([3,'white'])
Z(z[0])
Z([3,'1'])
Z([[6],[[7],[3,'carInfo']],[3,'seriesname']])
Z([[7],[3,'carInfo']])
Z([3,'usedInquiry'])
Z([[7],[3,'infoid']])
Z([[7],[3,'linkid']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_12=true;
var x=['./usedcar-package/pages/preview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_12_1()
var cMD=_mz(z,'app-navigation',['back',0,'background',1,'color',1,'home',2,'iconTheme',3,'share',4,'textOpacity',5,'title',6],[],e,s,gg)
_(r,cMD)
var oND=_mz(z,'used-inquiry',['carInfo',8,'id',1,'infoid',2,'linkid',3],[],e,s,gg)
_(r,oND)
var lOD=_mz(z,'app-privacy-setting',['bind:agree',12,'id',1],[],e,s,gg)
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/preview/index.wxml'] = [$gwx13_XC_12, './usedcar-package/pages/preview/index.wxml'];else __wxAppCode__['usedcar-package/pages/preview/index.wxml'] = $gwx13_XC_12( './usedcar-package/pages/preview/index.wxml' );
	;__wxRoute = "usedcar-package/pages/preview/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/preview/index.js";define("usedcar-package/pages/preview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=u(require("../../../utils/cache/cacheutil.js")),n=u(require("../../../utils/throttle.js")),r=u(require("../../../requests/request.js")),s=u(require("../../../utils/dayjs.js")),o=u(require("../../../service/getWxPhone")),c=require("../../../utils/usedcarStaParam.js");function u(e){return e&&e.__esModule?e:{default:e}}var d,l=require("../../../utils/util.js");Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,windowHeight:getApp().globalData.windowHeight,scrollTopNow:0,showBackTop:!1,scrollTop:0,tabActiveIndex:1,carInfo:{},recommendList:[],imageList:[],linkid:"xs_wxapp_9999999999_WXQCZJESCTPYXJ_0000_c235ox3E",tabBlockTopValue:[],tabClickStatus:!1,myPhone:"",myPhoneAuth:!1},onLoad:function(e){getApp().ah_stat().Event.stat("evt","pv","auto_mini_usedcar_picture_pv",{seriesid:e.seriesid||0,objectid:e.id}),this.__scrollTo=(0,n.default)(this._scrollTo,150,{}),this.options=e,this.setData({swiperCurrent:e.current,infoid:e.id}),this.getUsedInfo(e.id),this.getPhoneNumber(e.id),o.default.init(),getApp().ah_stat().Event.stat("evt","show","ershouche_tupian_show")},onReady:function(){},onShow:function(){getApp().ah_stat().pvBegin("ershouche_tupian_pv")},onHide:function(){var e=this.data.carInfo.id;getApp().ah_stat().pvEnd("ershouche_tupian_pv",{infoid:e})},onUnload:function(){var e=this.data.carInfo.id;getApp().ah_stat().pvEnd("ershouche_tupian_pv",{infoid:e}),wx.removeStorage({key:"usedCarFeedList"})},onPullDownRefresh:function(){},onReachBottom:function(){},onShareTimeline:function(){var e=this.options,t=this.data,a=t.imageList,i=t.swiperCurrent,n=l.setQueryParam(e).replace("?","");return{imageUrl:a[i],title:"汽车之家-海量二手车源，致力为消费者提供及时、全面、准确的价格信息",query:n}},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",path:"/usedcar-package/pages/preview/index?id=".concat(this.options.id,"&current=").concat(this.data.swiperCurrent,"&linkid=").concat(this.options.linkid)})},swiperChange:function(e){var t=e.detail.current;this.setData({swiperCurrent:t})},openInquiryDialog:function(e){var t=this,a=e.currentTarget.dataset.eventid,i=this.data.linkid;a&&getApp().ah_stat().Event.stat("evt","click",a),this.setData({linkid:i},(function(){t.selectComponent("#usedInquiry").showClick()}))},getUsedInfo:function(e){var t=this,a={data:{info_id:e}};r.default.getUsedCarInfo(a).then((function(a){if(a&&0==a.returncode){var i=a.result,n=i.car_info,r=void 0===n?{}:n,s=i.newcarprice,o=void 0===s?{}:s,c=i.usedcarassess,u=void 0===c?{}:c,d=(i.dealerinfo,i.pics),l=void 0===d?{}:d,p=[];1===r.isnewcar&&p.push("2年4万公里"),0===r.transfercount&&p.push("0次过户"),1===r.istop&&p.push("顶级配置"),r.isbrandcar&&r.isbrandcar>0&&p.push("4S店直卖"),1==r.haswarranty&&p.push("原厂质保期内"),1==r.extrepair&&p.push("延长质保期内"),1===r.islatestcar&&p.push("新上车源");var h={carname:r.carname,price:r.price,newcarprice:o.newcarprice,iscontainfe:r.iscontainfe,referenceprice:u.referenceprice,tags:p,firstregdate:r.firstregdate,mileage:r.mileage,environmental:r.environmental,displacement:r.displacement,gearbox:r.gearbox,transfercount:r.transfercount,countyname:r.countyname,publicdate:r.publicdate,caraddress:r.caraddress,seriesid:r.seriesid,seriesname:r.seriesname,specid:r.specid,specname:r.specname||r.carname,cname:r.cname,linktype:r.linktype,salename:r.salename,cid:r.cid,dealerid:r.dealerid,id:e,imageurl:r.imageurl};t.setData({carInfo:h,imageList:l.list},(function(){t.observerInquiry()}))}})).catch((function(e){wx.hideToast()}))},getPhoneNumber:function(e){var t=this,a=wx.getStorageSync(i.default.USERPHONE);if(a&&a.data)this.setData({myPhone:a.data});else{var n=wx.getStorageSync("getWxUserPhoneAuth");(0,s.default)().isSame(n,"day")&&this.setData({myPhone:1})}r.default.getSwitchStatusForUsedCar({data:{}}).then((function(e){0===e.returncode&&t.setData({myPhoneAuth:e.result.wxAuthorization})}))},callDealerPhone:(d=a(e().mark((function a(){var i,n,s=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data.carInfo,e.next=3,(0,c.staParam)();case 3:n=e.sent,r.default.getUsedCarPhoneNumber({data:t({_appid:"2scapp.ios",fromtype:"6",adfrom:"0",uniqueid:getApp().globalData.openid,sessionid:getApp().globalData.openid,infoid:i.id,sourceid:102,detailpageurl:"usedcar-package/pages/preview/index?sourcename=auto_wxapp"},n)}).then((function(e){if(0===e.returncode){var t=e.result.xnumber;s.callAction(t)}else wx.showToast({icon:"none",title:"获取失败，请重新获取！"})})).catch((function(e){wx.hideLoading(),wx.showToast({icon:"none",title:"获取失败，请重新获取！"})}));case 5:case"end":return e.stop()}}),a,this)}))),function(){return d.apply(this,arguments)}),callAction:function(i){var n,s=this.data,o=s.carInfo,u=s.myPhone;getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):wx.makePhoneCall({phoneNumber:i,success:(n=a(e().mark((function a(n){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{getApp().ah_stat().Event.stat("evt","click","ershouche_tupian_call_click",{infoId:o.id||0,cityId:o.cid||0,seriesId:o.seriesid||0,specId:o.specid||0,carName:o.carname||"",dealerId:o.dealerid||0,dealerPhone:i||0,userName:"客户",userPhone:1===u?0:u})}catch(e){console.warn(e)}return e.next=3,(0,c.staParam)();case 3:s=e.sent,r.default.callRecordCallback({data:t({infoid:o.id||0},s)});case 5:case"end":return e.stop()}}),a)}))),function(e){return n.apply(this,arguments)}),fail:function(e){try{getApp().ah_stat().Event.stat("evt","click","ershouche_tupian_call_click")}catch(e){console.warn(e)}}})},bindgetphonenumber:function(e){var t=this;if(e.detail.iv){!function(e){try{wx.setStorageSync("getWxUserPhoneAuth",(0,s.default)())}catch(e){console.warn(e)}e.setData({myPhone:1})}(this),wx.showLoading();var a={data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}};o.default.getMobileNumber(a).then((function(e){wx.hideLoading(),t.setData({myPhone:e},(function(){t.callDealerPhone(),i.default.put(i.default.USERPHONE,e,-1)}))})).catch((function(e){wx.hideLoading(),t.callDealerPhone()}))}else;},observerInquiry:function(){var e=this.data,t=e.carInfo,a=t.seriesid,i=t.specid,n=e.linkid;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:n,seriesid:a,specid:i})}});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/preview/index.js'});require("usedcar-package/pages/preview/index.js");$gwx13_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_13 || [];
function gz$gwx13_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'chartsData']])
Z([3,'index'])
Z([3,'setCurrentIndex'])
Z([3,'zhu-cont'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'style']])
Z([[2,'=='],[[7],[3,'currentCarIndex']],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_13=true;
var x=['./usedcar-package/pages/report/components/charts-baozhi/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_13_1()
var tQD=_v()
_(r,tQD)
var eRD=function(oTD,bSD,xUD,gg){
var fWD=_mz(z,'view',['bindtap',2,'class',1,'data-index',2,'style',3],[],oTD,bSD,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,6,oTD,bSD,gg)){cXD.wxVkey=1
}
cXD.wxXCkey=1
_(xUD,fWD)
return xUD
}
tQD.wxXCkey=2
_2z(z,0,eRD,e,s,gg,tQD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/report/components/charts-baozhi/index.wxml'] = [$gwx13_XC_13, './usedcar-package/pages/report/components/charts-baozhi/index.wxml'];else __wxAppCode__['usedcar-package/pages/report/components/charts-baozhi/index.wxml'] = $gwx13_XC_13( './usedcar-package/pages/report/components/charts-baozhi/index.wxml' );
	;__wxRoute = "usedcar-package/pages/report/components/charts-baozhi/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/report/components/charts-baozhi/index.js";define("usedcar-package/pages/report/components/charts-baozhi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{chartsData:{type:Array,value:[]},otherCharts:{type:Array,value:[]},yAis:{type:Array,value:[]},yPx:{type:String,value:""},seriesname:{type:String,value:""},firstregyear:{type:Number,value:-1,observer:function(e){e&&this.setData({curIndex:e-1,currentCarIndex:e-1})}}},data:{curIndex:0,currentCarIndex:-1},methods:{setCurrentIndex:function(e){var r=e.currentTarget.dataset.index;this.setData({curIndex:r})}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/report/components/charts-baozhi/index.js'});require("usedcar-package/pages/report/components/charts-baozhi/index.js");$gwx13_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_14 || [];
function gz$gwx13_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'chartsData']])
Z([3,'index'])
Z([3,'jump2scList'])
Z([a,[3,'zhu-label '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'iscurrent']],[1,'hover-label'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'position']],[1,'price']],[1,'zhu-pricelabel'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'jumpurl']])
Z([[2,'=='],[[7],[3,'position']],[1,'price']])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_14=true;
var x=['./usedcar-package/pages/report/components/charts/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_14_1()
var oZD=_v()
_(r,oZD)
var c1D=function(l3D,o2D,a4D,gg){
var e6D=_mz(z,'view',['bindtap',2,'class',1,'data-url',2],[],l3D,o2D,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,5,l3D,o2D,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
_(a4D,e6D)
return a4D
}
oZD.wxXCkey=2
_2z(z,0,c1D,e,s,gg,oZD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/report/components/charts/index.wxml'] = [$gwx13_XC_14, './usedcar-package/pages/report/components/charts/index.wxml'];else __wxAppCode__['usedcar-package/pages/report/components/charts/index.wxml'] = $gwx13_XC_14( './usedcar-package/pages/report/components/charts/index.wxml' );
	;__wxRoute = "usedcar-package/pages/report/components/charts/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/report/components/charts/index.js";define("usedcar-package/pages/report/components/charts/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{chartsData:{type:Array,value:[]},yAis:{type:Array,value:[]},yPx:{type:String,value:""},position:{type:String,value:""}},data:{},methods:{jump2scList:function(e){var a=e.currentTarget.dataset.url;a=a.replace("sourcename=mainapp","sourcename=ahxiaochengxu"),"price"==this.data.position&&(a=a.replace(/\/(\d.*)-(\d.*)\//g,"/$1_$2/")),wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(a))})}}});
},{isPage:false,isComponent:true,currentFile:'usedcar-package/pages/report/components/charts/index.js'});require("usedcar-package/pages/report/components/charts/index.js");$gwx13_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_15 || [];
function gz$gwx13_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'getReloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([a,[3,'page__box '],[[2,'?:'],[[2,'=='],[[7],[3,'curTab']],[1,1]],[1,'auto-hei'],[1,'']]])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([1,true])
Z([[7],[3,'navback']])
Z(z[5])
Z([3,'车辆分析报告'])
Z([[2,'!'],[[7],[3,'isempty']]])
Z([3,'archives-cont'])
Z([[2,'&&'],[[7],[3,'pricereport']],[[6],[[7],[3,'pricereport']],[3,'chart']]])
Z([[6],[[7],[3,'pricereport']],[3,'chart']])
Z([3,'price'])
Z([[6],[[7],[3,'pricereport']],[3,'yAis']])
Z([3,'数量/辆'])
Z([[7],[3,'baozhireport']])
Z([3,'panel-cont'])
Z([[6],[[7],[3,'baozhireport']],[3,'chart']])
Z(z[18])
Z([[6],[[7],[3,'baozhireport']],[3,'firstregyear']])
Z([[6],[[7],[3,'baozhireport']],[3,'otherchart']])
Z([[6],[[7],[3,'baozhireport']],[3,'seriesname']])
Z([[6],[[7],[3,'baozhireport']],[3,'yAis']])
Z([3,' '])
Z([[4],[[5],[[5],[[5],[1,3]],[1,2]],[1,1]]])
Z([3,'index'])
Z([[2,'=='],[[6],[[7],[3,'baozhireport']],[3,'ratio']],[[7],[3,'item']]])
Z([[7],[3,'transferreport']])
Z([[4],[[5],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]],[1,3]]])
Z(z[26])
Z([[2,'=='],[[6],[[7],[3,'transferreport']],[3,'transfercount']],[[7],[3,'item']]])
Z([[2,'&&'],[[7],[3,'mileagereport']],[[6],[[7],[3,'mileagereport']],[3,'chart']]])
Z([[6],[[7],[3,'mileagereport']],[3,'chart']])
Z([[6],[[7],[3,'mileagereport']],[3,'yAis']])
Z(z[15])
Z([[2,'&&'],[[7],[3,'agereport']],[[6],[[7],[3,'agereport']],[3,'chart']]])
Z([[6],[[7],[3,'agereport']],[3,'chart']])
Z([[6],[[7],[3,'agereport']],[3,'yAis']])
Z(z[15])
Z([[2,'&&'],[[7],[3,'hotreport']],[[6],[[7],[3,'hotreport']],[3,'hotval']]])
Z(z[25])
Z(z[26])
Z([[2,'=='],[[6],[[7],[3,'hotreport']],[3,'hotval']],[[7],[3,'item']]])
Z([[2,'>'],[[6],[[7],[3,'recommendList']],[3,'length']],[1,0]])
Z([[7],[3,'linkid']])
Z([[7],[3,'recommendList']])
Z([[2,'=='],[[7],[3,'curTab']],[1,2]])
Z([3,'暂无配置信息'])
Z([3,'usedInquiryId'])
Z([3,'popConsult'])
Z([[7],[3,'infoid']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_15=true;
var x=['./usedcar-package/pages/report/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_15_1()
var x9D=_mz(z,'page-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,x9D)
var o0D=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var cBE=_mz(z,'app-navigation',['back',5,'background',1,'home',2,'title',3],[],e,s,gg)
_(o0D,cBE)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,9,e,s,gg)){fAE.wxVkey=1
var oDE=_n('view')
_rz(z,oDE,'class',10,e,s,gg)
var cEE=_v()
_(oDE,cEE)
if(_oz(z,11,e,s,gg)){cEE.wxVkey=1
var oLE=_mz(z,'charts',['chartsData',12,'position',1,'yAis',2,'yPx',3],[],e,s,gg)
_(cEE,oLE)
}
var oFE=_v()
_(oDE,oFE)
if(_oz(z,16,e,s,gg)){oFE.wxVkey=1
var xME=_n('view')
_rz(z,xME,'class',17,e,s,gg)
var oNE=_v()
_(xME,oNE)
if(_oz(z,18,e,s,gg)){oNE.wxVkey=1
var fOE=_mz(z,'charts-baozhi',['chartsData',19,'firstregyear',1,'otherCharts',2,'seriesname',3,'yAis',4,'yPx',5],[],e,s,gg)
_(oNE,fOE)
}
else{oNE.wxVkey=2
var cPE=_v()
_(oNE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_v()
_(oTE,aVE)
if(_oz(z,27,cSE,oRE,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
return oTE
}
cPE.wxXCkey=2
_2z(z,25,hQE,e,s,gg,cPE,'item','index','index')
}
oNE.wxXCkey=1
oNE.wxXCkey=3
_(oFE,xME)
}
var lGE=_v()
_(oDE,lGE)
if(_oz(z,28,e,s,gg)){lGE.wxVkey=1
var tWE=_v()
_(lGE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_v()
_(x1E,f3E)
if(_oz(z,31,oZE,bYE,gg)){f3E.wxVkey=1
}
f3E.wxXCkey=1
return x1E
}
tWE.wxXCkey=2
_2z(z,29,eXE,e,s,gg,tWE,'item','index','index')
}
var aHE=_v()
_(oDE,aHE)
if(_oz(z,32,e,s,gg)){aHE.wxVkey=1
var c4E=_mz(z,'charts',['chartsData',33,'yAis',1,'yPx',2],[],e,s,gg)
_(aHE,c4E)
}
var tIE=_v()
_(oDE,tIE)
if(_oz(z,36,e,s,gg)){tIE.wxVkey=1
var h5E=_mz(z,'charts',['chartsData',37,'yAis',1,'yPx',2],[],e,s,gg)
_(tIE,h5E)
}
var eJE=_v()
_(oDE,eJE)
if(_oz(z,40,e,s,gg)){eJE.wxVkey=1
var o6E=_v()
_(eJE,o6E)
var c7E=function(l9E,o8E,a0E,gg){
var eBF=_v()
_(a0E,eBF)
if(_oz(z,43,l9E,o8E,gg)){eBF.wxVkey=1
}
eBF.wxXCkey=1
return a0E
}
o6E.wxXCkey=2
_2z(z,41,c7E,e,s,gg,o6E,'item','index','index')
}
var bKE=_v()
_(oDE,bKE)
if(_oz(z,44,e,s,gg)){bKE.wxVkey=1
}
var bCF=_mz(z,'Recommend',['linkid',45,'list',1],[],e,s,gg)
_(oDE,bCF)
cEE.wxXCkey=1
cEE.wxXCkey=3
oFE.wxXCkey=1
oFE.wxXCkey=3
lGE.wxXCkey=1
aHE.wxXCkey=1
aHE.wxXCkey=3
tIE.wxXCkey=1
tIE.wxXCkey=3
eJE.wxXCkey=1
bKE.wxXCkey=1
_(fAE,oDE)
var hCE=_v()
_(fAE,hCE)
if(_oz(z,47,e,s,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
}
else{fAE.wxVkey=2
var oDF=_n('list-nodata')
_rz(z,oDF,'text',48,e,s,gg)
_(fAE,oDF)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
fAE.wxXCkey=3
_(r,o0D)
var xEF=_n('used-inquiry')
_rz(z,xEF,'id',49,e,s,gg)
_(r,xEF)
var oFF=_mz(z,'usedcar-consult',['id',50,'infoid',1],[],e,s,gg)
_(r,oFF)
var fGF=_mz(z,'app-privacy-setting',['bind:agree',52,'id',1],[],e,s,gg)
_(r,fGF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/report/index.wxml'] = [$gwx13_XC_15, './usedcar-package/pages/report/index.wxml'];else __wxAppCode__['usedcar-package/pages/report/index.wxml'] = $gwx13_XC_15( './usedcar-package/pages/report/index.wxml' );
	;__wxRoute = "usedcar-package/pages/report/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/report/index.js";define("usedcar-package/pages/report/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=u(require("../../../requests/request.js")),n=u(require("../../../service/location.js")),o=u(require("../../../utils/debounce")),i=u(require("../../../service/getWxPhone")),c=require("../../../utils/usedcarStaParam.js");function u(e){return e&&e.__esModule?e:{default:e}}var p,s="4|127|1837|0|205531|304604";Page({data:{show:!1,networkAwait:!0,networkFailed:!1,isempty:!1,carInfo:null,recommendList:[],linkid:s,navback:"transparent",navBarHei:getApp().globalData.navigationBarHeight,pricereport:null,transferreport:null,mileagereport:null,agereport:null,hotreport:null,baozhireport:null},onLoad:function(e){var a=this,n=e.infoid;try{getApp().AH_STAT.Event.stat("evt","pv","auto_mini_spec_config_pv",e),this.setData({infoid:n}),new Promise(r(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.getCity();case 2:a.getReport(n);case 3:case"end":return e.stop()}}),e)}))))}catch(e){console.log(e)}},onReady:function(){},onShow:function(){},onPageScroll:function(e){e.scrollTop>this.data.navBarHei?"transparent"==this.data.navback&&this.setData({navback:"#fff"}):"#fff"==this.data.navback&&this.setData({navback:"transparent"})},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},getCity:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.default.getArea().then((function(t){e.setData({cityInfo:t})}));case 2:case"end":return t.stop()}}),r)})))()},getReport:function(e){var t=this,r={data:{infoid:e,_appid:"2sc.m"}};a.default.getUsedCarAnalyreport(r).then((function(e){if(e&&0==e.returncode&&e.result){var r=e.result;if(r.pricereport&&r.pricereport.chart){r.pricereport.maxYNum=Math.max.apply(null,r.pricereport.chart.map((function(e){return e.ynum})));var a=100*Math.round(r.pricereport.maxYNum/100)+100;r.pricereport.yAis=[5,4,3,2,1].map((function(e){return Math.round((e-1)*a/4)}));var n=["background-image: linear-gradient(179deg, #1CCD99 0%, #24E1AA 100%);","background-image: linear-gradient(180deg, #0099FF 0%, #0088FF 100%);","background-image: linear-gradient(0deg, #FF8C3B 0%, #FF6600 100%);"];r.pricereport.chart=r.pricereport.chart.map((function(e,t){return e.title="全国"+e.ynum+"辆",e.info="均价"+e.yavgprice+"万"+(e.iscurrent?"(含本车)":""),e.style=n[t]+"height:".concat(e.ynum/a*100,"%;"),e}))}if(r.mileagereport&&r.mileagereport.chart){r.mileagereport.maxYNum=Math.max.apply(null,r.mileagereport.chart.map((function(e){return e.ynum})));var o=100*Math.round(r.mileagereport.maxYNum/100)+100;r.mileagereport.yAis=[5,4,3,2,1].map((function(e){return Math.round((e-1)*o/4)})),r.mileagereport.chart=r.mileagereport.chart.map((function(e,t){return e.title=e.ynum+"辆",e.info="均价"+e.yavgprice+"万"+(e.iscurrent,""),e.style="height:".concat(e.ynum/o*100,"%;"),e.iscurrent?e.style+="background-image: linear-gradient(179deg, #1CCD99 0%, #24E1AA 100%);":e.style+="background: #E6EBF5;",e}))}if(r.agereport&&r.agereport.chart){r.agereport.maxYNum=Math.max.apply(null,r.agereport.chart.map((function(e){return e.ynum})));var i=100*Math.round(r.agereport.maxYNum/100)+100;r.agereport.yAis=[5,4,3,2,1].map((function(e){return Math.round((e-1)*i/4)})),r.agereport.chart=r.agereport.chart.map((function(e,t){return e.title=e.ynum+"辆",e.info="均价"+e.yavgprice+"万"+(e.iscurrent,""),e.style="height:".concat(e.ynum/i*100,"%;"),e.iscurrent?e.style+="background-image: linear-gradient(179deg, #1CCD99 0%, #24E1AA 100%);":e.style+="background: #E6EBF5;",e}))}r.baozhireport&&r.baozhireport.chart&&(r.baozhireport.maxYNum=Math.max.apply(null,r.baozhireport.chart.map((function(e){return Number(e.ynum.replace("%",""))}))),r.baozhireport.yAis=["100%","75%","50%","25%","0%"].map((function(e){return e})),r.baozhireport.chart=r.baozhireport.chart.map((function(e,t){return e.title=r.baozhireport.seriesname+" "+e.ynum,e.info="同级车均值"+r.baozhireport.otherchart[t].ynum,e.style="height:".concat(e.ynum,";"),e}))),r.transferreport&&r.transferreport.transfercount&&r.transferreport.transfercount>3&&(r.transferreport.transfercount=3),r.hotreport&&(r.hotreport.hotval>3?r.hotreport.hotval=3:0==r.hotreport.hotval&&(r.hotreport.hotval=1)),r.baozhireport&&(r.baozhireport.ratio>3?r.baozhireport.ratio=3:0==r.baozhireport.ratio&&(r.baozhireport.ratio=1)),t.setData({networkAwait:!1,networkFailed:!1,carInfo:e.result.carinfo,pricereport:r.pricereport,transferreport:r.transferreport,mileagereport:r.mileagereport,agereport:r.agereport,hotreport:r.hotreport,baozhireport:r.baozhireport,recommendList:r.recommendcars})}})).catch((function(e){console.log(e),t.setData({networkAwait:!1,networkFailed:!1})}))},getPhone:function(){var n=this;return r(t().mark((function r(){var o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,c.staParam)();case 2:o=t.sent,a.default.getUsedCarPhoneNumber({data:e({_appid:"2scapp.ios",fromtype:"6",adfrom:"0",uniqueid:getApp().globalData.openid,sessionid:getApp().globalData.openid,infoid:n.data.infoid,sourceid:102,detailpageurl:"detailpackage/pages/usedCar/detail/index?sourcename=auto_wxapp"},o)}).then((function(e){if(0===e.returncode){var t=e.result.xnumber;n.setData({phoneNumber:t})}}));case 4:case"end":return t.stop()}}),r)})))()},configNavItemTap:(0,o.default)((function(e){var t=this,r=e.currentTarget.dataset,a=r.name,n=r.index,o=this.data.scrollData;this.data.isScroll=!1,this.setData({show:!1,currentName:a,currentTop:o[n-1]?o[n-1]:0,curConfigIndex:n},(function(){setTimeout((function(){t.data.isScroll=!0}),300)}))}),300),inquiryTap:function(){var e=this.data.infoid;try{getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:s})}catch(e){console.error(e)}this.selectComponent("#usedInquiryId").showClick({infoid:e,linkid:s})},getPhoneNumber:function(n){var o,i=this;getApp().globalIsPc()?wx.showToast({icon:"none",title:"请在移动端使用该功能"}):(wx.makePhoneCall({phoneNumber:n,success:(o=r(t().mark((function r(n){var o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,c.staParam)();case 2:o=t.sent,a.default.callRecordCallback({data:e({infoid:i.data.carInfo.id||0},o)});case 4:case"end":return t.stop()}}),r)}))),function(e){return o.apply(this,arguments)})}),getApp().ah_stat().Event.stat("evt","click","ershouche_call_click",{id:n}))},callDealerPhone:(p=r(t().mark((function r(){var n,o,i=this;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=this.data.carInfo,t.next=3,(0,c.staParam)();case 3:o=t.sent,a.default.getUsedCarPhoneNumber({data:e({_appid:"2scapp.ios",fromtype:"6",adfrom:"0",uniqueid:getApp().globalData.openid,sessionid:getApp().globalData.openid,infoid:n.infoid,sourceid:102,detailpageurl:"usedcar-package/pages/report/index?sourcename=auto_wxapp"},o)}).then((function(e){if(0===e.returncode){var t=e.result.xnumber;i.getPhoneNumber(t)}else wx.showToast({icon:"none",title:"获取失败，请重新获取！"})})).catch((function(e){wx.hideLoading(),wx.showToast({icon:"none",title:"获取失败，请重新获取！"})}));case 5:case"end":return t.stop()}}),r,this)}))),function(){return p.apply(this,arguments)}),bindgetphonenumber:function(e){var t=this;if(e.detail.iv){!function(e){try{wx.setStorageSync("getWxUserPhoneAuth",dayjs())}catch(e){console.warn(e)}e.setData({myPhone:1})}(this),wx.showLoading();var r={data:{iv:e.detail.iv,encryptedData:e.detail.encryptedData}};i.default.getMobileNumber(r).then((function(e){wx.hideLoading(),t.setData({myPhone:e},(function(){t.callDealerPhone(),Cache.put(Cache.USERPHONE,e,-1)}))})).catch((function(e){wx.hideLoading(),t.callDealerPhone()}))}else;}});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/report/index.js'});require("usedcar-package/pages/report/index.js");