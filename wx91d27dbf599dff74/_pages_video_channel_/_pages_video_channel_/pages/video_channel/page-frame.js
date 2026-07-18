var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/floating/floating',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/loading/loading',{"component":true,"usingComponents":{"popup":"../popup/popup"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/popup/popup',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/components/sign-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/add-address/add-address',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/book-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/feeds/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/follow-guide/follow-guide',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/help-error-cases/help-error-cases',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/interact-task/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/invite-friend/invite-friend',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/living-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/major-book-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/major-live-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/my-reward/my-reward',{"component":true,"usingComponents":{"popup":"../../../components/popup/popup","add-address":"../add-address/add-address"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/small-video/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/upload-img/upload-img',{"component":true,"usingComponents":{"live-loading":"../../../components/loading/loading"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/components/video-group/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/index/index',{"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"popup":"../components/popup/popup","user-info":"/pages/common-components/user-info/user-info","subscribe-guider":"/pages/common-components/subscribe-guider/index","living-video":"./components/living-video/index","major-live-video":"./components/major-live-video/index","major-book-video":"./components/major-book-video/index","book-video":"./components/book-video/index","dialog-dong-dong":"./components/dialog-dong-dong/dialog-dong-dong","video-group":"./components/video-group/index","feeds":"./components/feeds/index","upload-img":"./components/upload-img/upload-img","follow-guide":"./components/follow-guide/follow-guide","my-reward":"./components/my-reward/my-reward","invite-friend":"./components/invite-friend/invite-friend","floating":"../components/floating/floating","help-error-cases":"./components/help-error-cases/help-error-cases","interact-task":"./components/interact-task/index","small-video":"./components/small-video/index","nav-bar":"../../../components/nav-bar/nav-bar","sign-dialog":"../components/sign-dialog/index"},"componentPlaceholder":{"user-info":"view","subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/common/toast/toast',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-center/index',{"component":true,"usingComponents":{"exchange-item":"../exchange-item/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-history-item/index',{"component":true,"usingComponents":{"popup":"../../../components/popup/popup","exchange-success":"../exchange-success/index","fail-common":"../fail-common/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-history/index',{"component":true,"usingComponents":{"exchange-history-item":"../exchange-history-item/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-item/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/exchange-success/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/fail-common/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/red-envelopes/red-envelopes',{"component":true,"usingComponents":{"popup":"./../../../components/popup/popup","exchange-center":"../exchange-center/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/rule-reward/rule-reward',{"component":true,"usingComponents":{"popup":"./../../../components/popup/popup","exchange-history":"../exchange-history/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/sign-in/sign-in',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/components/task/task',{"component":true,"usingComponents":{"popup":"../../../components/popup/popup","toast":"../../common/toast/toast"}});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/interact-task/index',{"navigationBarTitleText":"签到领红包","usingComponents":{"rule-reward":"./components/rule-reward/rule-reward","red-envelopes":"./components/red-envelopes/red-envelopes","sign-in":"./components/sign-in/sign-in","task":"./components/task/task","custom-toast":"./common/toast/toast","popup":"../components/popup/popup","sign-dialog":"../components/sign-dialog/index","subscribe-guider":"/pages/common-components/subscribe-guider/index","exchange-success":"./components/exchange-success/index","fail-common":"./components/fail-common/index"},"componentPlaceholder":{"subscribe-guider":"view"},"__warning__":"invalid page.json [\"componentPlaceholder\"]"});__wxCodeSpace__.addComponentStaticConfig('pages/video_channel/join-group/index',{"navigationBarTitleText":"加入社群","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/video_channel/index/index",["common/modal/modal","common/toast/toast"]);__wxCodeSpace__.addTemplateDependencies("pages/video_channel/interact-task/index",["common/modal/modal","common/toast/toast"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={"m_./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml:preHandle":np_0,"m_./pages/video_channel/index/components/feeds/index.wxml:feedsHandle":np_1,"m_./pages/video_channel/index/components/major-live-video/index.wxml:majorLiveHandle":np_2,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml']={};
f_['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml']['preHandle'] =nv_require("m_./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml:preHandle");
function np_0(){var nv_module={nv_exports:{}};var nv_formateDateTime = (function (nv_time){var nv_date = nv_getDate(+(nv_time * 1000));var nv_y = nv_date.nv_getFullYear();var nv_m = nv_date.nv_getMonth() + 1;var nv_d = nv_date.nv_getDate();var nv_h = nv_date.nv_getHours();var nv_mu = nv_date.nv_getMinutes();nv_m = nv_m < 10 ? "0" + nv_m:nv_m;nv_d = nv_d < 10 ? "0" + nv_d:nv_d;nv_h = nv_h < 10 ? "0" + nv_h:nv_h;nv_mu = nv_mu < 10 ? "0" + nv_mu:nv_mu;return(nv_m + '.' + nv_d + ' ' + nv_h + ':' + nv_mu)});nv_module.nv_exports = ({nv_formateDateTime:nv_formateDateTime,});return nv_module.nv_exports;}

f_['./pages/video_channel/index/components/feeds/index.wxml']={};
f_['./pages/video_channel/index/components/feeds/index.wxml']['feedsHandle'] =nv_require("m_./pages/video_channel/index/components/feeds/index.wxml:feedsHandle");
function np_1(){var nv_module={nv_exports:{}};var nv_dealPrice = (function (nv_price){return(('' + Number(nv_price || 0).nv_toFixed(2)).nv_split('.'))});nv_module.nv_exports = ({nv_dealPrice:nv_dealPrice,});return nv_module.nv_exports;}

f_['./pages/video_channel/index/components/major-live-video/index.wxml']={};
f_['./pages/video_channel/index/components/major-live-video/index.wxml']['majorLiveHandle'] =nv_require("m_./pages/video_channel/index/components/major-live-video/index.wxml:majorLiveHandle");
function np_2(){var nv_module={nv_exports:{}};var nv_dealPrice = (function (nv_price){return(Number)(nv_price).nv_toFixed(2)});nv_module.nv_exports = ({nv_dealPrice:nv_dealPrice,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx11();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./common/toast/toast.wxss'))__COMMON_STYLESHEETS__['./common/toast/toast.wxss']=[".",[1],"toast{position:fixed;left:",[0,175],";top:50%;-webkit-transform:translateY(-61.8%);transform:translateY(-61.8%);z-index:9999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;box-sizing:border-box;padding:15px;width:",[0,400],";border-radius:5px;background:rgba(0,0,0,.7)}\n.",[1],"toast.",[1],"active{width:",[0,600],";left:",[0,85],"}\n.",[1],"toast wx-icon{margin-bottom:10px}\n.",[1],"toast wx-text,.",[1],"toast wx-view{word-break:break-all;font-size:14px;color:#fff}\n.",[1],"toast wx-text{width:100%;text-align:center}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/video_channel/styles/common.wxss'))__COMMON_STYLESHEETS__['./pages/video_channel/styles/common.wxss']=["@-webkit-keyframes boundOut{0%{-webkit-transform:scale(1);transform:scale(1)}\n25%{-webkit-transform:scale(.8);transform:scale(.8)}\n50%{-webkit-transform:scale(1);transform:scale(1)}\n75%{-webkit-transform:scale(.8);transform:scale(.8)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes boundOut{0%{-webkit-transform:scale(1);transform:scale(1)}\n25%{-webkit-transform:scale(.8);transform:scale(.8)}\n50%{-webkit-transform:scale(1);transform:scale(1)}\n75%{-webkit-transform:scale(.8);transform:scale(.8)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"img-wrap{position:absolute;top:",[0,16],";left:",[0,16],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;height:",[0,36],";width:",[0,36],";margin-right:",[0,14],";background-color:#fff;border-radius:",[0,36],"}\n.",[1],"img-wrap\x3e.",[1],"img{-webkit-animation:boundOut 1s linear infinite;animation:boundOut 1s linear infinite;width:",[0,20],";height:",[0,20],"}\n.",[1],"ellipse{overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"no-scroll{scrollbar-width:none;-ms-overflow-style:none}\n.",[1],"no-scroll::-webkit-scrollbar{display:none;width:0!important}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-item\x22]{display:block}\n[is\x3d\x22pages/jd_live/self_npm/@jd/mp-recycle-view/recycle-view\x22]{display:block;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/video_channel/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/video_channel/');$gwx11_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
function gz$gwx11_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'logo']])
Z([3,'onClick'])
Z([3,'floating posf'])
Z([[7],[3,'hidden']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'noClose']]],[[7],[3,'IMG_FLOATING_CLOSE']]])
Z([3,'onClose'])
Z([3,'floating_close'])
Z([a,[3,'background:url('],[[7],[3,'IMG_FLOATING_CLOSE']],[3,') no-repeat center/24rpx 24rpx']])
Z([3,'floating_tar'])
Z([3,'floating_tar_pic'])
Z([3,'aspectFit'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_0=true;
var x=['./pages/video_channel/components/floating/floating.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:tap',1,'class',1,'hidden',2],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['catch:tap',5,'class',1,'style',2],[],e,s,gg)
_(oD,fE)
}
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(cF,hG)
_(xC,cF)
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/floating/floating.wxml'] = [$gwx11_XC_0, './pages/video_channel/components/floating/floating.wxml'];else __wxAppCode__['pages/video_channel/components/floating/floating.wxml'] = $gwx11_XC_0( './pages/video_channel/components/floating/floating.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/components/floating/floating.wxss'] = setCssToHead([".",[1],"floating{width:",[0,140],";height:",[0,140],";position:fixed;right:",[0,10],";z-index:12}\n.",[1],"floating_close{position:absolute;right:0;top:0;width:",[0,24],";height:",[0,24],";z-index:12}\n.",[1],"floating_tar_pic{width:",[0,140],";height:",[0,140],"}\n",],undefined,{path:"./pages/video_channel/components/floating/floating.wxss"});
}$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[1,0]])
Z([[7],[3,'show']])
Z(z[2])
Z([3,'dot-carousel'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./pages/video_channel/components/loading/loading.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var cI=_mz(z,'popup',['contentStyle',0,'noClose',1,'show',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,3,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',4,e,s,gg)
_(oJ,lK)
}
oJ.wxXCkey=1
_(r,cI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/loading/loading.wxml'] = [$gwx11_XC_1, './pages/video_channel/components/loading/loading.wxml'];else __wxAppCode__['pages/video_channel/components/loading/loading.wxml'] = $gwx11_XC_1( './pages/video_channel/components/loading/loading.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/components/loading/loading.wxss'] = setCssToHead([".",[1],"dot-carousel{position:relative;left:",[0,-10034],";width:",[0,40],";height:",[0,40],";border-radius:100%;background-color:#9880ff;color:#9880ff;box-shadow:",[0,9984]," 0 0 0 #ff8b00,",[0,10034]," 0 0 0 #ff1c01,",[0,10084]," 0 0 0 #b400ff;-webkit-animation:dot-carousel 1.5s linear infinite;animation:dot-carousel 1.5s linear infinite}\n@-webkit-keyframes dot-carousel{0%{box-shadow:",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff}\n50%{box-shadow:",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01}\nto{box-shadow:",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00}\n}@keyframes dot-carousel{0%{box-shadow:",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff}\n50%{box-shadow:",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00,",[0,10034]," 0 0 ",[0,1]," #ff1c01}\nto{box-shadow:",[0,10034]," 0 0 ",[0,1]," #ff1c01,",[0,10084]," 0 0 ",[0,-8]," #b400ff,",[0,9984]," 0 0 ",[0,-8]," #ff8b00}\n}",],undefined,{path:"./pages/video_channel/components/loading/loading.wxss"});
}$gwx11_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
function gz$gwx11_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popup_wrap'])
Z([[7],[3,'customStyle']])
Z([[2,'&&'],[[7],[3,'currentShow']],[[7],[3,'mask']]])
Z([3,'popup_mask'])
Z([[7],[3,'currentInited']])
Z([3,'popup'])
Z([a,[3,'popup_content '],[[2,'+'],[[2,'+'],[[7],[3,'transition']],[1,' ']],[[7],[3,'type']]]])
Z([[7],[3,'contentStyle']])
Z([[2,'!'],[[7],[3,'noClose']]])
Z([3,'onClose'])
Z([a,[3,'popup_content_close '],[[7],[3,'transition']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_2=true;
var x=['./pages/video_channel/components/popup/popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_2_1()
var tM=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,2,e,s,gg)){eN.wxVkey=1
var oP=_n('view')
_rz(z,oP,'class',3,e,s,gg)
_(eN,oP)
}
var bO=_v()
_(tM,bO)
if(_oz(z,4,e,s,gg)){bO.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',5,e,s,gg)
var oR=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var cT=_n('slot')
_(oR,cT)
var fS=_v()
_(oR,fS)
if(_oz(z,8,e,s,gg)){fS.wxVkey=1
var hU=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
_(fS,hU)
}
fS.wxXCkey=1
_(xQ,oR)
_(bO,xQ)
}
eN.wxXCkey=1
bO.wxXCkey=1
_(r,tM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/popup/popup.wxml'] = [$gwx11_XC_2, './pages/video_channel/components/popup/popup.wxml'];else __wxAppCode__['pages/video_channel/components/popup/popup.wxml'] = $gwx11_XC_2( './pages/video_channel/components/popup/popup.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/components/popup/popup.wxss'] = setCssToHead([".",[1],"popup{position:fixed;top:0;left:0;width:100%;height:100vh;-webkit-transform-origin:center center;transform-origin:center center}\n.",[1],"popup_wrap{position:fixed;top:50%;left:50%;width:0;height:0;z-index:200}\n.",[1],"popup_mask{position:fixed;top:0;bottom:0;left:0;right:0;background:rgba(0,0,0,.8)}\n.",[1],"popup_content{position:absolute;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"popup_content.",[1],"center{top:50%;left:50%;opacity:0;-webkit-transform-origin:top left;transform-origin:top left;-webkit-transform:scale(.7) translate(-50%,-50%);transform:scale(.7) translate(-50%,-50%)}\n.",[1],"popup_content.",[1],"center.",[1],"show{-webkit-animation:centerShowAni .5s cubic-bezier(.17,.67,.44,1.18) forwards;animation:centerShowAni .5s cubic-bezier(.17,.67,.44,1.18) forwards}\n.",[1],"popup_content.",[1],"center.",[1],"hide{-webkit-animation:centerHideAni .2s ease-in-out forwards;animation:centerHideAni .2s ease-in-out forwards}\n.",[1],"popup_content.",[1],"bottom{left:50%;bottom:0;opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\n.",[1],"popup_content.",[1],"bottom.",[1],"show{-webkit-animation:bottomShowAni .5s forwards;animation:bottomShowAni .5s forwards}\n.",[1],"popup_content.",[1],"bottom.",[1],"hide{-webkit-animation:bottomHideAni .3s ease-in-out forwards;animation:bottomHideAni .3s ease-in-out forwards}\n.",[1],"popup_content_close{margin-top:",[0,17],";width:",[0,60],";height:",[0,60],";background:url(https://img12.360buyimg.com/img/s180x180_jfs/t1/111931/5/13448/1748/5f21004bE45fd5545/ab5e5802bc163709.png.dpg);background-size:100% 100%;background-position:50%;background-repeat:no-repeat}\n@-webkit-keyframes centerShowAni{0%{opacity:0;-webkit-transform:scale(.7) translate(-50%,-50%);transform:scale(.7) translate(-50%,-50%)}\nto{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\n}@keyframes centerShowAni{0%{opacity:0;-webkit-transform:scale(.7) translate(-50%,-50%);transform:scale(.7) translate(-50%,-50%)}\nto{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\n}@-webkit-keyframes centerHideAni{0%{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\nto{opacity:0;-webkit-transform:scale(.5) translate(-50%,-50%);transform:scale(.5) translate(-50%,-50%)}\n}@keyframes centerHideAni{0%{opacity:1;-webkit-transform:scale(1) translate(-50%,-50%);transform:scale(1) translate(-50%,-50%)}\nto{opacity:0;-webkit-transform:scale(.5) translate(-50%,-50%);transform:scale(.5) translate(-50%,-50%)}\n}@-webkit-keyframes bottomShowAni{0%{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\nto{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\n}@keyframes bottomShowAni{0%{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\nto{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\n}@-webkit-keyframes bottomHideAni{0%{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\nto{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\n}@keyframes bottomHideAni{0%{opacity:1;-webkit-transform:translate(-50%);transform:translate(-50%)}\nto{opacity:0;-webkit-transform:translate(-50%,100%);transform:translate(-50%,100%)}\n}",],undefined,{path:"./pages/video_channel/components/popup/popup.wxss"});
}$gwx11_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_3 || [];
function gz$gwx11_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sign-dialog-container'])
Z([3,'title'])
Z([3,'text'])
Z([3,'left'])
Z([3,'签到成功，获得奖励'])
Z([3,'right'])
Z([3,'reward-wrap'])
Z([[2,'&&'],[[7],[3,'signData']],[[6],[[7],[3,'signData']],[3,'zbbInfo']]])
Z([3,'coin-content'])
Z([3,'coin-img'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/202691/22/14276/5263/6185233aE509be685/0ffc94715a0202c7.png'])
Z([3,'description ellipse'])
Z([a,[[6],[[6],[[7],[3,'signData']],[3,'zbbInfo']],[3,'quantity']],[3,'直播币']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'signData']],[[6],[[7],[3,'signData']],[3,'hbInfo']]],[[6],[[7],[3,'signData']],[3,'zbbInfo']]],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]])
Z([3,'icon-plus'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/114757/28/27327/1745/61852335E1a71bbc6/5491eae1a0018355.png'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'signData']],[[6],[[7],[3,'signData']],[3,'hbInfo']]],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]])
Z([3,'red-packet-content'])
Z([3,'denomination ellipse'])
Z([a,[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'discount']]])
Z([3,'price-tag'])
Z([3,'元'])
Z(z[11])
Z([3,'无门槛红包'])
Z([3,'desc'])
Z([3,'——直播币可兑换京东无门槛红包——'])
Z([3,'handleNextDayClick'])
Z([3,'btn'])
Z([[7],[3,'pageId']])
Z([[7],[3,'signData']])
Z([3,'shadow'])
Z(z[2])
Z([3,'明天提醒我'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'signData']],[3,'hbInfo']],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]],[[2,'==='],[[6],[[7],[3,'signData']],[3,'signDays']],[[6],[[7],[3,'signData']],[3,'totalDays']]]])
Z([3,'tips'])
Z([a,[3,'\n        连续签'],[[6],[[7],[3,'signData']],[3,'totalDays']],[3,'天，额外送您1个红包\n    ']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'signData']],[3,'hbInfo']]],[[2,'!=='],[[6],[[7],[3,'signData']],[3,'signDays']],[[6],[[7],[3,'signData']],[3,'totalDays']]]])
Z(z[34])
Z([3,'\n        明天可以继续领哦\n    '])
Z([[2,'&&'],[[6],[[7],[3,'signData']],[3,'hbInfo']],[[2,'!'],[[6],[[6],[[7],[3,'signData']],[3,'hbInfo']],[3,'success']]]])
Z(z[34])
Z([3,'\n        本月红包抢完了，下次早点来哦\n    '])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_3=true;
var x=['./pages/video_channel/components/sign-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_3_1()
var cW=_n('view')
_rz(z,cW,'class',0,e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',1,e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',2,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',3,e,s,gg)
_(e2,b3)
var o4=_n('text')
var x5=_oz(z,4,e,s,gg)
_(o4,x5)
_(e2,o4)
var o6=_n('view')
_rz(z,o6,'class',5,e,s,gg)
_(e2,o6)
_(t1,e2)
_(cW,t1)
var f7=_n('view')
var c8=_n('view')
_rz(z,c8,'class',6,e,s,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,7,e,s,gg)){h9.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',8,e,s,gg)
var lCB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
_(oBB,lCB)
var aDB=_n('view')
_rz(z,aDB,'class',11,e,s,gg)
var tEB=_oz(z,12,e,s,gg)
_(aDB,tEB)
_(oBB,aDB)
_(h9,oBB)
}
var o0=_v()
_(c8,o0)
if(_oz(z,13,e,s,gg)){o0.wxVkey=1
var eFB=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(o0,eFB)
}
var cAB=_v()
_(c8,cAB)
if(_oz(z,16,e,s,gg)){cAB.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',17,e,s,gg)
var oHB=_n('view')
_rz(z,oHB,'class',18,e,s,gg)
var xIB=_n('text')
var oJB=_oz(z,19,e,s,gg)
_(xIB,oJB)
_(oHB,xIB)
var fKB=_n('text')
_rz(z,fKB,'class',20,e,s,gg)
var cLB=_oz(z,21,e,s,gg)
_(fKB,cLB)
_(oHB,fKB)
_(bGB,oHB)
var hMB=_n('view')
_rz(z,hMB,'class',22,e,s,gg)
var oNB=_oz(z,23,e,s,gg)
_(hMB,oNB)
_(bGB,hMB)
_(cAB,bGB)
}
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(f7,c8)
var cOB=_n('view')
_rz(z,cOB,'class',24,e,s,gg)
var oPB=_oz(z,25,e,s,gg)
_(cOB,oPB)
_(f7,cOB)
_(cW,f7)
var lQB=_mz(z,'view',['bind:tap',26,'class',1,'pageid',2,'signdata',3],[],e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',30,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',31,e,s,gg)
var eTB=_oz(z,32,e,s,gg)
_(tSB,eTB)
_(aRB,tSB)
_(lQB,aRB)
_(cW,lQB)
var oX=_v()
_(cW,oX)
if(_oz(z,33,e,s,gg)){oX.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',34,e,s,gg)
var oVB=_oz(z,35,e,s,gg)
_(bUB,oVB)
_(oX,bUB)
}
var lY=_v()
_(cW,lY)
if(_oz(z,36,e,s,gg)){lY.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',37,e,s,gg)
var oXB=_oz(z,38,e,s,gg)
_(xWB,oXB)
_(lY,xWB)
}
var aZ=_v()
_(cW,aZ)
if(_oz(z,39,e,s,gg)){aZ.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',40,e,s,gg)
var cZB=_oz(z,41,e,s,gg)
_(fYB,cZB)
_(aZ,fYB)
}
oX.wxXCkey=1
lY.wxXCkey=1
aZ.wxXCkey=1
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/components/sign-dialog/index.wxml'] = [$gwx11_XC_3, './pages/video_channel/components/sign-dialog/index.wxml'];else __wxAppCode__['pages/video_channel/components/sign-dialog/index.wxml'] = $gwx11_XC_3( './pages/video_channel/components/sign-dialog/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/components/sign-dialog/index.wxss'] = setCssToHead([".",[1],"sign-dialog-container{position:relative;background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/169274/9/22241/25668/61692781E755e3640/c310de49fdacc442.png);background-repeat:no-repeat;background-size:100% 100%;width:",[0,566],";height:",[0,594],";margin-bottom:",[0,67],";box-sizing:border-box}\n.",[1],"sign-dialog-container .",[1],"title{padding-top:",[0,78],";margin-bottom:",[0,40],";box-sizing:content-box;height:",[0,48],";line-height:",[0,48],";text-align:center}\n.",[1],"sign-dialog-container .",[1],"title .",[1],"text{position:relative;font-size:",[0,36],";font-family:PingFangSC;font-weight:500;color:#b46c33}\n.",[1],"sign-dialog-container .",[1],"title .",[1],"text .",[1],"left,.",[1],"sign-dialog-container .",[1],"title .",[1],"text .",[1],"right{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,6],";height:",[0,6],";background-color:#ffa20a;border-radius:50%}\n.",[1],"sign-dialog-container .",[1],"title .",[1],"text .",[1],"left{left:",[0,80],"}\n.",[1],"sign-dialog-container .",[1],"title .",[1],"text .",[1],"right{right:",[0,80],"}\n.",[1],"sign-dialog-container .",[1],"img{width:",[0,196],";height:",[0,198],";display:block;margin:",[0,39]," auto ",[0,32],"}\n.",[1],"sign-dialog-container .",[1],"btn{margin:",[0,47]," auto 0;width:",[0,386],";height:",[0,70],";background:radial-gradient(circle at 50% 118.31%,rgba(255,228,146,.5) 0,rgba(255,242,202,.5) 100%);border-radius:",[0,35],";box-shadow:inset 0 ",[0,1]," ",[0,7]," 0 rgba(255,252,245,.6)}\n.",[1],"sign-dialog-container .",[1],"btn .",[1],"shadow{width:",[0,386],";height:",[0,75],";line-height:",[0,70],";text-align:center;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,37],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"sign-dialog-container .",[1],"btn .",[1],"shadow .",[1],"text{font-size:",[0,34],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n.",[1],"sign-dialog-container .",[1],"reward-wrap{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;margin-bottom:",[0,26],"}\n.",[1],"sign-dialog-container .",[1],"red-packet-content{position:relative;margin:0 auto;width:",[0,142],";height:",[0,178],";border-bottom-right-radius:",[0,16],";overflow:hidden;border-radius:",[0,8],";background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/220882/34/2779/7251/61810b96Ed3437e5b/6babd25ad8f8478c.png)}\n.",[1],"sign-dialog-container .",[1],"red-packet-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:100%;height:",[0,90],";background:linear-gradient(180deg,transparent,rgba(0,0,0,.66));font-family:PingFangSC;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"sign-dialog-container .",[1],"red-packet-content .",[1],"denomination{margin-top:",[0,15],";line-height:",[0,61],";height:",[0,61],";background:linear-gradient(130.89deg,#fff3da,#ffebb0);-webkit-background-clip:text;-webkit-text-fill-color:transparent;color:transparent;font-size:",[0,48],";font-family:PingFangSC;font-weight:500;width:100%;text-align:center}\n.",[1],"sign-dialog-container .",[1],"red-packet-content .",[1],"denomination .",[1],"price-tag{font-size:",[0,21],"}\n.",[1],"sign-dialog-container .",[1],"red-packet-content .",[1],"description{font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:#fff;width:100%;text-align:center}\n.",[1],"sign-dialog-container .",[1],"coin-content{margin:0 auto;width:",[0,142],";height:",[0,178],";background:url(https://img13.360buyimg.com/imagetools/jfs/t1/213607/35/3291/3298/6185233eE20db943b/7628ff2be367722e.png);background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"sign-dialog-container .",[1],"coin-content .",[1],"coin-img{width:",[0,102],";height:",[0,92],";display:block;margin:0 auto;padding-top:",[0,33],"}\n.",[1],"sign-dialog-container .",[1],"coin-content .",[1],"description{font-size:",[0,22],";font-family:PingFangSC;font-weight:500;color:#c47451;text-align:center}\n.",[1],"sign-dialog-container .",[1],"icon-coin{width:",[0,102],";height:",[0,99],"}\n.",[1],"sign-dialog-container .",[1],"icon-plus{width:",[0,35],";height:",[0,35],";margin:0 ",[0,-50],"}\n.",[1],"sign-dialog-container .",[1],"desc{height:",[0,33],";line-height:",[0,33],";margin-bottom:",[0,38],";color:#ae512d}\n.",[1],"sign-dialog-container .",[1],"desc,.",[1],"sign-dialog-container .",[1],"tips{text-align:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:400}\n.",[1],"sign-dialog-container .",[1],"tips{position:absolute;width:100%;color:#fcc8a6;bottom:",[0,-43],"}\n",],undefined,{path:"./pages/video_channel/components/sign-dialog/index.wxss"});
}$gwx11_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_4 || [];
function gz$gwx11_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'img-size detail-head-img'])
Z([3,'formSubmit'])
Z([3,'detail-panel flex-column'])
Z([3,'dialog-title'])
Z([3,'填写奖品邮寄地址'])
Z([3,'form'])
Z([3,'form-line'])
Z([3,'form-line__text'])
Z([3,'姓名'])
Z([a,[3,'form-line__input '],[[2,'?:'],[[7],[3,'elementDisabled']],[1,'form-line__input--disabled'],[1,'']]])
Z([[7],[3,'elementDisabled']])
Z([3,'name'])
Z([3,'请填写收件人姓名'])
Z([3,'font-size:28rpx;font-weight:normal;color:rgba(185,185,185,1);'])
Z([[6],[[7],[3,'addressInfo']],[3,'name']])
Z(z[7])
Z(z[8])
Z([3,'手机号'])
Z([a,z[10][1],z[10][2]])
Z(z[11])
Z([3,'mobile'])
Z([3,'请填写手机号'])
Z(z[14])
Z([3,'number'])
Z([[6],[[7],[3,'addressInfo']],[3,'mobile']])
Z(z[7])
Z(z[8])
Z([3,'地址'])
Z([a,z[10][1],z[10][2]])
Z(z[11])
Z([3,'address'])
Z([3,'请填写收货地址'])
Z(z[14])
Z([[6],[[7],[3,'addressInfo']],[3,'address']])
Z([3,'form-tips'])
Z([a,[[2,'?:'],[[7],[3,'elementDisabled']],[1,'如需修改地址，请联系客服'],[1,'提交后不可修改 请仔细填写地址']]])
Z([a,[[2,'?:'],[[7],[3,'elementDisabled']],[1,'submit-disabeld'],[1,'submit-enabled']],[3,' form-submit img-size']])
Z([3,'submit'])
Z([a,[3,'\n                '],[[2,'?:'],[[7],[3,'elementDisabled']],[1,'已提交'],[1,'提交']],[3,'\n            ']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_4=true;
var x=['./pages/video_channel/index/components/add-address/add-address.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_4_1()
var o2B=_n('view')
_rz(z,o2B,'class',0,e,s,gg)
var c3B=_n('image')
_rz(z,c3B,'class',1,e,s,gg)
_(o2B,c3B)
var o4B=_n('form')
_rz(z,o4B,'catchsubmit',2,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',3,e,s,gg)
var a6B=_n('view')
_rz(z,a6B,'class',4,e,s,gg)
var t7B=_oz(z,5,e,s,gg)
_(a6B,t7B)
_(l5B,a6B)
var e8B=_n('view')
_rz(z,e8B,'class',6,e,s,gg)
var b9B=_n('view')
_rz(z,b9B,'class',7,e,s,gg)
var o0B=_n('view')
_rz(z,o0B,'class',8,e,s,gg)
var xAC=_oz(z,9,e,s,gg)
_(o0B,xAC)
_(b9B,o0B)
var oBC=_mz(z,'input',['class',10,'disabled',1,'name',2,'placeholder',3,'placeholderStyle',4,'value',5],[],e,s,gg)
_(b9B,oBC)
_(e8B,b9B)
var fCC=_n('view')
_rz(z,fCC,'class',16,e,s,gg)
var cDC=_n('view')
_rz(z,cDC,'class',17,e,s,gg)
var hEC=_oz(z,18,e,s,gg)
_(cDC,hEC)
_(fCC,cDC)
var oFC=_mz(z,'input',['class',19,'disabled',1,'name',2,'placeholder',3,'placeholderStyle',4,'type',5,'value',6],[],e,s,gg)
_(fCC,oFC)
_(e8B,fCC)
var cGC=_n('view')
_rz(z,cGC,'class',26,e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',27,e,s,gg)
var lIC=_oz(z,28,e,s,gg)
_(oHC,lIC)
_(cGC,oHC)
var aJC=_mz(z,'input',['class',29,'disabled',1,'name',2,'placeholder',3,'placeholderStyle',4,'value',5],[],e,s,gg)
_(cGC,aJC)
_(e8B,cGC)
_(l5B,e8B)
var tKC=_n('view')
_rz(z,tKC,'class',35,e,s,gg)
var eLC=_oz(z,36,e,s,gg)
_(tKC,eLC)
_(l5B,tKC)
var bMC=_mz(z,'button',['class',37,'formType',1],[],e,s,gg)
var oNC=_oz(z,39,e,s,gg)
_(bMC,oNC)
_(l5B,bMC)
_(o4B,l5B)
_(o2B,o4B)
_(r,o2B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxml'] = [$gwx11_XC_4, './pages/video_channel/index/components/add-address/add-address.wxml'];else __wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxml'] = $gwx11_XC_4( './pages/video_channel/index/components/add-address/add-address.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/add-address/add-address.wxss'] = setCssToHead([".",[1],"flex-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"img-size{background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"detail-head-img{width:",[0,542],";height:",[0,218],";min-height:",[0,218],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/89225/20/17014/19453/614d9920E0e1329bd/8bde9e2e835ec082.png)}\n.",[1],"detail-panel{position:relative;width:",[0,594],";background:linear-gradient(180deg,rgba(255,252,244,.3) 50%,rgba(255,236,180,.3)),linear-gradient(#fff,#fff);border:",[0,4]," solid #e46df2;border-radius:",[0,16],";margin-top:",[0,-12],"}\n.",[1],"dialog-title{font-size:",[0,44],";font-family:PingFangSC;font-weight:600;color:#262626;margin-top:",[0,48],"}\n.",[1],"form{-webkit-flex-direction:column;flex-direction:column;margin:",[0,24]," ",[0,48]," 0}\n.",[1],"form,.",[1],"form .",[1],"form-line{width:",[0,498],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"form .",[1],"form-line{height:",[0,70],";-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,24],"}\n.",[1],"form .",[1],"form-line .",[1],"form-line__text{font-size:",[0,26],";font-family:PingFangSC;font-weight:600;color:#262626}\n.",[1],"form .",[1],"form-line .",[1],"form-line__input{width:",[0,391],";height:",[0,70],";font-size:",[0,28],";font-family:PingFangSC;font-weight:400;background:#f2f2f2;border-radius:",[0,10],";padding-left:",[0,17],"}\n.",[1],"form .",[1],"form-line .",[1],"form-line__input--disabled{color:#b9b9b9}\n.",[1],"form-tips{font-size:",[0,22],";color:#8c8c8c;margin-top:",[0,48],"}\n.",[1],"form-submit,.",[1],"form-tips{font-family:PingFangSC;font-weight:600}\n.",[1],"form-submit{width:",[0,470],";height:",[0,84],";margin:",[0,24]," 0 ",[0,36],";text-align:center;line-height:",[0,84],";font-size:",[0,36],";color:#fff9e6}\n.",[1],"submit-enabled{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/197680/17/9853/8859/614d990aE654eaa49/ccc3369fcb335ab1.png)}\n.",[1],"submit-disabeld{background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/198439/4/14917/9656/6178c2a7E302c16ef/a04d8961536781b7.png)}\n.",[1],"form-submit:after{border:none}\n",],undefined,{path:"./pages/video_channel/index/components/add-address/add-address.wxss"});
}$gwx11_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_5 || [];
function gz$gwx11_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]],[[2,'!'],[[7],[3,'isCommon']]]],[[2,'!'],[[7],[3,'isSingle']]]])
Z([3,'handleClick'])
Z([3,'book-container'])
Z([[7],[3,'bookInfo']])
Z([3,'video-content'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'bookInfo']],[3,'headUrl']],[3,');']])
Z([3,'bottom-tag'])
Z([3,'nickname ellipse'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'nickname']]])
Z([3,'description ellipse'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'description']]])
Z([3,'video-tag'])
Z([3,'预告'])
Z([3,'video-footer'])
Z([3,'time'])
Z([[6],[[7],[3,'bookInfo']],[3,'startTimeStr']])
Z([3,'book-notice-img'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/162099/19/21970/1129/616eb749E1d3f0f4f/50151b7eec3a154a.png'])
Z([3,'book-time ellipse'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'startTimeStr']]])
Z([3,'book-btn'])
Z([[6],[[7],[3,'bookInfo']],[3,'reserveFlag']])
Z([3,'已预约'])
Z([[2,'!'],[[6],[[7],[3,'bookInfo']],[3,'reserveFlag']]])
Z([3,'预约'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]],[[7],[3,'isCommon']]],[[2,'!'],[[7],[3,'isSingle']]]])
Z([3,'book-common-container'])
Z(z[4])
Z([a,z[5][1],z[5][2],z[5][3]])
Z(z[6])
Z(z[7])
Z([a,z[8][1]])
Z(z[11])
Z(z[12])
Z(z[1])
Z(z[13])
Z(z[3])
Z(z[9])
Z([a,z[10][1]])
Z(z[18])
Z([a,z[19][1]])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]],[[7],[3,'isSingle']]])
Z([3,'book-single-container'])
Z(z[4])
Z([a,z[5][1],z[5][2],z[5][3]])
Z(z[11])
Z(z[12])
Z([3,'video-right'])
Z(z[7])
Z([a,z[8][1]])
Z(z[9])
Z([a,z[10][1]])
Z([3,'bottom'])
Z(z[18])
Z([a,z[19][1]])
Z(z[1])
Z(z[20])
Z(z[3])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_5=true;
var x=['./pages/video_channel/index/components/book-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_5_1()
var oPC=_v()
_(r,oPC)
if(_oz(z,0,e,s,gg)){oPC.wxVkey=1
var hSC=_mz(z,'view',['catchtap',1,'class',1,'data-bookinfo',2],[],e,s,gg)
var oTC=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cUC=_n('view')
_rz(z,cUC,'class',6,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',7,e,s,gg)
var lWC=_oz(z,8,e,s,gg)
_(oVC,lWC)
_(cUC,oVC)
var aXC=_n('view')
_rz(z,aXC,'class',9,e,s,gg)
var tYC=_oz(z,10,e,s,gg)
_(aXC,tYC)
_(cUC,aXC)
_(oTC,cUC)
_(hSC,oTC)
var eZC=_n('view')
_rz(z,eZC,'class',11,e,s,gg)
var b1C=_oz(z,12,e,s,gg)
_(eZC,b1C)
_(hSC,eZC)
var o2C=_n('view')
_rz(z,o2C,'class',13,e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',14,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,15,e,s,gg)){o4C.wxVkey=1
var f5C=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(o4C,f5C)
}
var c6C=_n('text')
_rz(z,c6C,'class',18,e,s,gg)
var h7C=_oz(z,19,e,s,gg)
_(c6C,h7C)
_(x3C,c6C)
o4C.wxXCkey=1
_(o2C,x3C)
var o8C=_n('view')
_rz(z,o8C,'class',20,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,21,e,s,gg)){c9C.wxVkey=1
var lAD=_n('text')
var aBD=_oz(z,22,e,s,gg)
_(lAD,aBD)
_(c9C,lAD)
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,23,e,s,gg)){o0C.wxVkey=1
var tCD=_n('text')
var eDD=_oz(z,24,e,s,gg)
_(tCD,eDD)
_(o0C,tCD)
}
c9C.wxXCkey=1
o0C.wxXCkey=1
_(o2C,o8C)
_(hSC,o2C)
_(oPC,hSC)
}
var fQC=_v()
_(r,fQC)
if(_oz(z,25,e,s,gg)){fQC.wxVkey=1
var bED=_n('view')
_rz(z,bED,'class',26,e,s,gg)
var oFD=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
var xGD=_n('view')
_rz(z,xGD,'class',29,e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'class',30,e,s,gg)
var fID=_oz(z,31,e,s,gg)
_(oHD,fID)
_(xGD,oHD)
_(oFD,xGD)
_(bED,oFD)
var cJD=_n('view')
_rz(z,cJD,'class',32,e,s,gg)
var hKD=_oz(z,33,e,s,gg)
_(cJD,hKD)
_(bED,cJD)
var oLD=_mz(z,'view',['catchtap',34,'class',1,'data-bookinfo',2],[],e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',37,e,s,gg)
var oND=_oz(z,38,e,s,gg)
_(cMD,oND)
_(oLD,cMD)
var lOD=_n('view')
_rz(z,lOD,'class',39,e,s,gg)
var aPD=_oz(z,40,e,s,gg)
_(lOD,aPD)
_(oLD,lOD)
var tQD=_n('view')
_rz(z,tQD,'class',41,e,s,gg)
var eRD=_v()
_(tQD,eRD)
if(_oz(z,42,e,s,gg)){eRD.wxVkey=1
var oTD=_n('text')
var xUD=_oz(z,43,e,s,gg)
_(oTD,xUD)
_(eRD,oTD)
}
var bSD=_v()
_(tQD,bSD)
if(_oz(z,44,e,s,gg)){bSD.wxVkey=1
var oVD=_n('text')
var fWD=_oz(z,45,e,s,gg)
_(oVD,fWD)
_(bSD,oVD)
}
eRD.wxXCkey=1
bSD.wxXCkey=1
_(oLD,tQD)
_(bED,oLD)
_(fQC,bED)
}
var cRC=_v()
_(r,cRC)
if(_oz(z,46,e,s,gg)){cRC.wxVkey=1
var cXD=_n('view')
_rz(z,cXD,'class',47,e,s,gg)
var hYD=_mz(z,'view',['class',48,'style',1],[],e,s,gg)
_(cXD,hYD)
var oZD=_n('view')
_rz(z,oZD,'class',50,e,s,gg)
var c1D=_oz(z,51,e,s,gg)
_(oZD,c1D)
_(cXD,oZD)
var o2D=_n('view')
_rz(z,o2D,'class',52,e,s,gg)
var l3D=_n('view')
_rz(z,l3D,'class',53,e,s,gg)
var a4D=_oz(z,54,e,s,gg)
_(l3D,a4D)
_(o2D,l3D)
var t5D=_n('view')
_rz(z,t5D,'class',55,e,s,gg)
var e6D=_oz(z,56,e,s,gg)
_(t5D,e6D)
_(o2D,t5D)
var b7D=_n('view')
_rz(z,b7D,'class',57,e,s,gg)
var o8D=_n('view')
_rz(z,o8D,'class',58,e,s,gg)
var x9D=_oz(z,59,e,s,gg)
_(o8D,x9D)
_(b7D,o8D)
var o0D=_mz(z,'view',['catchtap',60,'class',1,'data-bookinfo',2],[],e,s,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,63,e,s,gg)){fAE.wxVkey=1
var hCE=_n('text')
var oDE=_oz(z,64,e,s,gg)
_(hCE,oDE)
_(fAE,hCE)
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,65,e,s,gg)){cBE.wxVkey=1
var cEE=_n('text')
var oFE=_oz(z,66,e,s,gg)
_(cEE,oFE)
_(cBE,cEE)
}
fAE.wxXCkey=1
cBE.wxXCkey=1
_(b7D,o0D)
_(o2D,b7D)
_(cXD,o2D)
_(cRC,cXD)
}
oPC.wxXCkey=1
fQC.wxXCkey=1
cRC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/book-video/index.wxml'] = [$gwx11_XC_5, './pages/video_channel/index/components/book-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/book-video/index.wxml'] = $gwx11_XC_5( './pages/video_channel/index/components/book-video/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/book-video/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"book-container{position:relative;width:",[0,345],";height:",[0,490],";margin-right:",[0,20],";padding-top:",[0,12],";box-sizing:border-box;border-radius:",[0,16],";background:linear-gradient(180deg,#fff,#ffeaea);box-shadow:0 0 20px 0 hsla(0,0%,76.9%,.5)}\n.",[1],"book-container .",[1],"video-tag{position:absolute;top:0;left:0;width:",[0,64],";height:",[0,36],";line-height:",[0,36],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/205630/6/7533/1079/614ad8b6E5cd0aa5f/d98943ca379ded51.png)}\n.",[1],"book-container .",[1],"video-content{position:relative;margin:0 auto;width:",[0,321],";height:",[0,338],";background-size:100% 100%;border-bottom-right-radius:",[0,16],";overflow:hidden;border-radius:",[0,8],"}\n.",[1],"book-container .",[1],"video-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:100%;height:",[0,90],";background:linear-gradient(180deg,transparent,rgba(0,0,0,.66));font-family:PingFangSC;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"book-container .",[1],"video-content .",[1],"nickname{font-size:",[0,24],";width:100%;text-align:center}\n.",[1],"book-container .",[1],"video-content .",[1],"description{font-size:",[0,32],";font-weight:600;width:100%;text-align:center}\n.",[1],"book-container .",[1],"video-footer{margin-top:",[0,20],";width:",[0,345],";height:",[0,121],";background:url(https://img10.360buyimg.com/imagetools/jfs/t1/210663/38/1595/8006/614ad7d2E70e8a7a8/1aadeb4093305e45.png);background-size:100% 100%;background-repeat:no-repeat;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"book-container .",[1],"video-footer,.",[1],"book-container .",[1],"video-footer .",[1],"time{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"book-container .",[1],"video-footer .",[1],"time{-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,16],"}\n.",[1],"book-container .",[1],"video-footer .",[1],"book-notice-img{width:",[0,20],";height:",[0,20],"}\n.",[1],"book-container .",[1],"video-footer .",[1],"book-time{width:100%;line-height:1;margin-left:",[0,8],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#f33}\n.",[1],"book-container .",[1],"video-footer .",[1],"book-btn{width:",[0,154],";height:",[0,52],";line-height:",[0,52],";text-align:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff9e6;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:30px;box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"book-common-container{position:relative;width:",[0,216],";box-sizing:border-box;border-radius:",[0,16],";margin-right:",[0,20],";box-shadow:0 0 20px 0 hsla(0,0%,76.9%,.5);background:#fff}\n.",[1],"book-common-container .",[1],"video-tag{position:absolute;top:0;left:0;width:",[0,64],";height:",[0,36],";line-height:",[0,36],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/205630/6/7533/1079/614ad8b6E5cd0aa5f/d98943ca379ded51.png)}\n.",[1],"book-common-container .",[1],"video-content{position:relative;width:100%;height:",[0,234],";background-size:100% 100%;overflow:hidden;border-radius:",[0,16],";border-bottom-left-radius:0}\n.",[1],"book-common-container .",[1],"video-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:100%;height:",[0,60],";padding-top:",[0,26],";text-align:center;box-sizing:border-box;background:linear-gradient(180deg,transparent,rgba(0,0,0,.66));font-size:",[0,20],";font-family:PingFangSC;font-weight:400;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"book-common-container .",[1],"video-footer{width:",[0,216],";height:",[0,146],";padding-top:",[0,16],";text-align:center}\n.",[1],"book-common-container .",[1],"video-footer .",[1],"description{width:100%;margin-bottom:",[0,10],";line-height:1;font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#000}\n.",[1],"book-common-container .",[1],"video-footer .",[1],"book-time{width:100%;height:",[0,26],";margin-bottom:",[0,16],";font-size:",[0,20],";font-family:PingFangSC;font-weight:600;color:#f33}\n.",[1],"book-common-container .",[1],"video-footer .",[1],"book-btn{margin:0 auto;width:",[0,154],";height:",[0,52],";line-height:",[0,52],";text-align:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff9e6;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:30px;box-shadow:0 4px ",[0,16]," 0 rgba(250,167,155,.6),inset 0 -2px ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"book-single-container{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;width:100%;box-sizing:border-box;border-radius:",[0,16],";overflow:hidden;box-shadow:0 0 20px 0 hsla(0,0%,76.9%,.5);background:#fff}\n.",[1],"book-single-container .",[1],"video-tag{position:absolute;top:0;left:0;width:",[0,64],";height:",[0,36],";line-height:",[0,36],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/205630/6/7533/1079/614ad8b6E5cd0aa5f/d98943ca379ded51.png)}\n.",[1],"book-single-container .",[1],"video-content{position:relative;width:",[0,216],";height:",[0,234],";background-size:100% 100%;overflow:hidden;border-radius:",[0,16],";border-bottom-left-radius:0}\n.",[1],"book-single-container .",[1],"video-right{width:",[0,494],";box-sizing:border-box;padding:",[0,20],"}\n.",[1],"book-single-container .",[1],"video-right .",[1],"nickname{width:100%;font-size:",[0,28],";margin-bottom:",[0,20],";font-family:PingFangSC;font-weight:600;color:#1a1a1a}\n.",[1],"book-single-container .",[1],"video-right .",[1],"description{width:100%;margin-bottom:",[0,70],";line-height:1;font-size:",[0,24],";font-family:PingFangSC;color:#1a1a1a}\n.",[1],"book-single-container .",[1],"video-right .",[1],"bottom{display:-webkit-flex;display:flex;-webkit-justify-content:space-around;justify-content:space-around;-webkit-align-items:center;align-items:center}\n.",[1],"book-single-container .",[1],"video-right .",[1],"book-time{width:100%;line-height:1;font-size:",[0,20],";font-family:PingFangSC;font-weight:600;color:#f33}\n.",[1],"book-single-container .",[1],"video-right .",[1],"book-btn{padding:0 ",[0,12],";min-width:",[0,80],";height:",[0,38],";line-height:",[0,38],";text-align:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff9e6;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:30px;box-shadow:0 4px ",[0,16]," 0 rgba(250,167,155,.6),inset 0 -2px ",[0,10]," 0 hsla(0,0%,100%,.6)}\n",],undefined,{path:"./pages/video_channel/index/components/book-video/index.wxss"});
}$gwx11_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_6 || [];
function gz$gwx11_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isDefault']]],[[7],[3,'canShowChanelLive']]],[[7],[3,'configInfo']]],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]])
Z([3,'channel-live-img'])
Z([3,'handleChannelLickTap'])
Z(z[1])
Z([[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'feedId']])
Z([[6],[[7],[3,'configInfo']],[3,'channelId']])
Z([3,'channel-dong-root'])
Z([3,'dialog-container'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'configInfo']],[3,'topUrl']],[3,');']])
Z([3,'dialog-header'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'configInfo']],[3,'benefit']]])
Z([[7],[3,'isDefault']])
Z([3,'dialog-content default-content'])
Z([[6],[[7],[3,'configInfo']],[3,'groupQrcode']])
Z([3,'widthFix'])
Z([3,'true'])
Z(z[14])
Z([3,'dialog-content'])
Z([a,z[8][1],[[2,'?:'],[[7],[3,'isDefault']],[[6],[[7],[3,'configInfo']],[3,'groupQrcode']],[[6],[[7],[3,'configInfo']],[3,'bookImg']]],z[8][3]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]])
Z([[2,'!'],[[7],[3,'canShowChanelLive']]])
Z([3,'live-tag'])
Z([3,'live-tag-img-wrap'])
Z(z[15])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/103071/36/18890/1455/61445d55E28a9f250/b7bad9401e093d49.png'])
Z([3,'\n                            直播中\n                        '])
Z([[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'description']])
Z([3,'bottom-tag'])
Z([a,[3,'\n                            '],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'description']],[3,'\n                        ']])
Z(z[1])
Z(z[4])
Z([[6],[[7],[3,'liveInfo']],[3,'channelId']])
Z([a,z[8][1],[[6],[[7],[3,'configInfo']],[3,'bookImg']],z[8][3]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'reservable']],[1,true]]])
Z([3,'reserve-tag'])
Z([3,'\n                    预告\n                '])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'reservable']],[1,true]]],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'startTime']]])
Z(z[28])
Z([a,[3,'\n                    '],[[12],[[6],[[7],[3,'preHandle']],[3,'formateDateTime']],[[5],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'startTime']]]],[3,'开播\n                ']])
Z([[2,'&&'],[[7],[3,'configInfo']],[[6],[[7],[3,'configInfo']],[3,'liveInfo']]])
Z([3,'dialog-actions'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]],[[2,'!'],[[7],[3,'canShowChanelLive']]]])
Z([3,'handleClickButton'])
Z([3,'button-primary has-animate'])
Z([3,'\n                    进入直播间\n                '])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]],[[2,'==='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'reservable']],[1,true]]],[[2,'!'],[[7],[3,'hasReserve']]]])
Z(z[43])
Z(z[44])
Z([3,'\n                    快点我预约\n                '])
Z([[2,'&&'],[[2,'!=='],[[6],[[6],[[7],[3,'configInfo']],[3,'liveInfo']],[3,'status']],[1,2]],[[7],[3,'hasReserve']]])
Z(z[43])
Z([3,'button-primary'])
Z([3,'\n                    已预约\n                '])
Z([3,'dialog-footer'])
Z([a,[3,'footer-left '],[[2,'?:'],[[7],[3,'isDefault']],[1,'default-footer'],[1,'']]])
Z([3,'footer-desc'])
Z([a,[[6],[[7],[3,'configInfo']],[3,'groupName1']]])
Z(z[56])
Z([a,[[6],[[7],[3,'configInfo']],[3,'groupName2']]])
Z([3,'footer-tip'])
Z([[2,'==='],[[6],[[7],[3,'configInfo']],[3,'showFlag']],[1,'0']])
Z([a,[[7],[3,'sCanTxt']]])
Z([[2,'!'],[[7],[3,'isDefault']]])
Z([3,'footer-right-img'])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_6=true;
var x=['./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_6_1()
var aHE=_v()
_(r,aHE)
if(_oz(z,0,e,s,gg)){aHE.wxVkey=1
var tIE=_n('view')
_rz(z,tIE,'class',1,e,s,gg)
var eJE=_mz(z,'channel-live',['bind:tap',2,'class',1,'feedId',2,'finderUserName',3],[],e,s,gg)
_(tIE,eJE)
_(aHE,tIE)
}
else{aHE.wxVkey=2
var bKE=_n('view')
_rz(z,bKE,'class',6,e,s,gg)
var oLE=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',9,e,s,gg)
var fOE=_n('view')
_rz(z,fOE,'class',10,e,s,gg)
var cPE=_oz(z,11,e,s,gg)
_(fOE,cPE)
_(oNE,fOE)
_(oLE,oNE)
var xME=_v()
_(oLE,xME)
if(_oz(z,12,e,s,gg)){xME.wxVkey=1
var hQE=_mz(z,'image',['class',13,'data-src',1,'mode',2,'showMenuByLongpress',3,'src',4],[],e,s,gg)
_(xME,hQE)
}
else{xME.wxVkey=2
var cSE=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,20,e,s,gg)){oTE.wxVkey=1
var tWE=_v()
_(oTE,tWE)
if(_oz(z,21,e,s,gg)){tWE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',22,e,s,gg)
var oZE=_mz(z,'image',['class',23,'mode',1,'src',2],[],e,s,gg)
_(bYE,oZE)
var x1E=_oz(z,26,e,s,gg)
_(bYE,x1E)
_(tWE,bYE)
var eXE=_v()
_(tWE,eXE)
if(_oz(z,27,e,s,gg)){eXE.wxVkey=1
var o2E=_n('view')
_rz(z,o2E,'class',28,e,s,gg)
var f3E=_oz(z,29,e,s,gg)
_(o2E,f3E)
_(eXE,o2E)
}
eXE.wxXCkey=1
}
else{tWE.wxVkey=2
var c4E=_mz(z,'channel-live',['class',30,'feedId',1,'finderUserName',2,'style',3],[],e,s,gg)
_(tWE,c4E)
}
tWE.wxXCkey=1
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,34,e,s,gg)){lUE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',35,e,s,gg)
var o6E=_oz(z,36,e,s,gg)
_(h5E,o6E)
_(lUE,h5E)
}
var aVE=_v()
_(cSE,aVE)
if(_oz(z,37,e,s,gg)){aVE.wxVkey=1
var c7E=_n('view')
_rz(z,c7E,'class',38,e,s,gg)
var o8E=_oz(z,39,e,s,gg)
_(c7E,o8E)
_(aVE,c7E)
}
oTE.wxXCkey=1
lUE.wxXCkey=1
aVE.wxXCkey=1
_(xME,cSE)
var oRE=_v()
_(xME,oRE)
if(_oz(z,40,e,s,gg)){oRE.wxVkey=1
var l9E=_n('view')
_rz(z,l9E,'class',41,e,s,gg)
var a0E=_v()
_(l9E,a0E)
if(_oz(z,42,e,s,gg)){a0E.wxVkey=1
var bCF=_mz(z,'view',['bind:tap',43,'class',1],[],e,s,gg)
var oDF=_oz(z,45,e,s,gg)
_(bCF,oDF)
_(a0E,bCF)
}
var tAF=_v()
_(l9E,tAF)
if(_oz(z,46,e,s,gg)){tAF.wxVkey=1
var xEF=_mz(z,'view',['bind:tap',47,'class',1],[],e,s,gg)
var oFF=_oz(z,49,e,s,gg)
_(xEF,oFF)
_(tAF,xEF)
}
var eBF=_v()
_(l9E,eBF)
if(_oz(z,50,e,s,gg)){eBF.wxVkey=1
var fGF=_mz(z,'view',['bind:tap',51,'class',1],[],e,s,gg)
var cHF=_oz(z,53,e,s,gg)
_(fGF,cHF)
_(eBF,fGF)
}
a0E.wxXCkey=1
tAF.wxXCkey=1
eBF.wxXCkey=1
_(oRE,l9E)
}
oRE.wxXCkey=1
}
var hIF=_n('view')
_rz(z,hIF,'class',54,e,s,gg)
var cKF=_n('view')
_rz(z,cKF,'class',55,e,s,gg)
var oLF=_n('view')
_rz(z,oLF,'class',56,e,s,gg)
var lMF=_oz(z,57,e,s,gg)
_(oLF,lMF)
_(cKF,oLF)
var aNF=_n('view')
_rz(z,aNF,'class',58,e,s,gg)
var tOF=_oz(z,59,e,s,gg)
_(aNF,tOF)
_(cKF,aNF)
var ePF=_n('view')
_rz(z,ePF,'class',60,e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,61,e,s,gg)){bQF.wxVkey=1
var oRF=_n('text')
var xSF=_oz(z,62,e,s,gg)
_(oRF,xSF)
_(bQF,oRF)
}
bQF.wxXCkey=1
_(cKF,ePF)
_(hIF,cKF)
var oJF=_v()
_(hIF,oJF)
if(_oz(z,63,e,s,gg)){oJF.wxVkey=1
var oTF=_mz(z,'image',['class',64,'data-src',1,'mode',2,'showMenuByLongpress',3,'src',4],[],e,s,gg)
_(oJF,oTF)
}
oJF.wxXCkey=1
_(oLE,hIF)
xME.wxXCkey=1
_(bKE,oLE)
_(aHE,bKE)
}
aHE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'] = [$gwx11_XC_6, './pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'];else __wxAppCode__['pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml'] = $gwx11_XC_6( './pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],"@-webkit-keyframes boundOut{0%{-webkit-transform:scale(1);transform:scale(1)}\n25%{-webkit-transform:scale(.9);transform:scale(.9)}\n50%{-webkit-transform:scale(1);transform:scale(1)}\n75%{-webkit-transform:scale(.9);transform:scale(.9)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes boundOut{0%{-webkit-transform:scale(1);transform:scale(1)}\n25%{-webkit-transform:scale(.9);transform:scale(.9)}\n50%{-webkit-transform:scale(1);transform:scale(1)}\n75%{-webkit-transform:scale(.9);transform:scale(.9)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"channel-live-img{width:",[0,600],";height:",[0,800],";margin-bottom:",[0,50],"}\n.",[1],"dialog-container{box-sizing:border-box;position:relative;width:",[0,658],";height:",[0,1106],";padding-top:",[0,422],";background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"dialog-container .",[1],"dialog-header{position:relative}\n.",[1],"dialog-container .",[1],"dialog-header .",[1],"title{width:",[0,402],";margin:0 auto;text-align:center;font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#262626;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"dialog-container .",[1],"dialog-content{display:block;position:relative;margin:",[0,28]," auto;width:",[0,256],";height:",[0,256],";background-size:100% 100%;border-radius:",[0,16],"}\n.",[1],"dialog-container .",[1],"dialog-content .",[1],"live-tag{position:absolute;top:",[0,15],";left:",[0,14],";font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;width:",[0,122],";height:",[0,32],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-flex-direction:row;flex-direction:row;border-radius:",[0,16],";padding:0;background-color:rgba(0,0,0,.5)}\n.",[1],"dialog-container .",[1],"dialog-content .",[1],"live-tag .",[1],"live-tag-img-wrap{height:",[0,32],";width:",[0,36],";margin-right:",[0,14],"}\n.",[1],"dialog-container .",[1],"dialog-content .",[1],"reserve-tag{position:absolute;top:0;left:0;width:",[0,56],";height:",[0,36],";line-height:",[0,36],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/45876/10/17142/1078/6135df1fE05560651/acc98c2668dba529.png)}\n.",[1],"dialog-container .",[1],"dialog-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:",[0,256],";height:",[0,44],";background:linear-gradient(90deg,#6841ff,#4a29ff);line-height:",[0,44],";text-align:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis;border-radius:0 0 ",[0,16]," ",[0,16],"}\n.",[1],"dialog-container .",[1],"dialog-actions{position:relative;display:-webkit-flex;display:flex;-webkit-flex-flow:column;flex-flow:column;-webkit-align-items:center;align-items:center}\n.",[1],"dialog-container .",[1],"dialog-actions .",[1],"button-primary{width:",[0,450],";height:",[0,84],";line-height:",[0,84],";font-size:",[0,36],";font-family:PingFangSC;color:#fff9e6;text-align:center;font-weight:600;background:url(https://img12.360buyimg.com/imagetools/jfs/t1/88001/40/18984/9296/61445a85Ede17429d/1372acc1140372c5.png);background-repeat:no-repeat;background-size:100% 100%;border-radius:50px;box-shadow:inset 0 -2px 10px 0 hsla(0,0%,100%,.6)}\n.",[1],"dialog-container .",[1],"dialog-actions .",[1],"has-animate{-webkit-animation:boundOut 1s linear infinite;animation:boundOut 1s linear infinite}\n.",[1],"dialog-container .",[1],"xloading{padding:",[0,60]," 0}\n.",[1],"dialog-container .",[1],"dialog-footer{position:absolute;bottom:",[0,73],";left:0;width:100%;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;padding:0 ",[0,66],"}\n.",[1],"dialog-container .",[1],"dialog-footer .",[1],"footer-left{padding-top:",[0,10],"}\n.",[1],"dialog-container .",[1],"dialog-footer .",[1],"footer-left .",[1],"footer-desc{width:",[0,404],";line-height:1;margin-bottom:",[0,14],";font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"dialog-container .",[1],"dialog-footer .",[1],"footer-left .",[1],"footer-tip{width:",[0,404],";min-height:",[0,20],";box-sizing:border-box;padding-top:",[0,10],";white-space:nowrap;overflow:hidden;text-overflow:ellipse;-o-text-overflow:ellipsis;font-size:",[0,20],";font-family:PingFangSC;font-weight:400;color:#fff}\n.",[1],"dialog-container .",[1],"dialog-footer .",[1],"default-footer .",[1],"footer-desc,.",[1],"dialog-container .",[1],"dialog-footer .",[1],"default-footer .",[1],"footer-tip{width:",[0,526],"}\n.",[1],"dialog-container .",[1],"dialog-footer .",[1],"footer-right-img{width:",[0,122],";height:",[0,124],"}\n.",[1],"dialog-container .",[1],"default-content{width:",[0,330],";height:",[0,340],"}\n",],undefined,{path:"./pages/video_channel/index/components/dialog-dong-dong/dialog-dong-dong.wxss"});
}$gwx11_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_7 || [];
function gz$gwx11_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'sku-container'])
Z([[7],[3,'skuInfo']])
Z([3,'sku-content'])
Z([[6],[[7],[3,'skuInfo']],[3,'image']])
Z([3,'sku-footer'])
Z([3,'sku-desc'])
Z([[2,'=='],[[6],[[7],[3,'skuInfo']],[3,'zy']],[1,1]])
Z([3,'sku-from'])
Z([3,'自营'])
Z([3,'sku-name'])
Z([a,[[6],[[7],[3,'skuInfo']],[3,'name']]])
Z([3,'price-wrap'])
Z([3,'price'])
Z([3,'current-price ellipse'])
Z([3,'price-tag'])
Z([3,'¥'])
Z([a,[[6],[[12],[[6],[[7],[3,'feedsHandle']],[3,'dealPrice']],[[5],[[6],[[7],[3,'skuInfo']],[3,'pPrice']]]],[1,0]],[3,'.']])
Z(z[15])
Z([a,[[6],[[12],[[6],[[7],[3,'feedsHandle']],[3,'dealPrice']],[[5],[[6],[[7],[3,'skuInfo']],[3,'pPrice']]]],[1,1]]])
Z([[6],[[7],[3,'skuInfo']],[3,'tag']])
Z([3,'sku-tag ellipse'])
Z([a,[[6],[[7],[3,'skuInfo']],[3,'tag']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_7=true;
var x=['./pages/video_channel/index/components/feeds/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_7_1()
var cVF=_mz(z,'view',['bindtap',0,'class',1,'data-skuinfo',1],[],e,s,gg)
var hWF=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cVF,hWF)
var oXF=_n('view')
_rz(z,oXF,'class',5,e,s,gg)
var cYF=_n('view')
_rz(z,cYF,'class',6,e,s,gg)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,7,e,s,gg)){oZF.wxVkey=1
var l1F=_n('text')
_rz(z,l1F,'class',8,e,s,gg)
var a2F=_oz(z,9,e,s,gg)
_(l1F,a2F)
_(oZF,l1F)
}
var t3F=_n('text')
_rz(z,t3F,'class',10,e,s,gg)
var e4F=_oz(z,11,e,s,gg)
_(t3F,e4F)
_(cYF,t3F)
oZF.wxXCkey=1
_(oXF,cYF)
var b5F=_n('view')
_rz(z,b5F,'class',12,e,s,gg)
var x7F=_n('view')
_rz(z,x7F,'class',13,e,s,gg)
var o8F=_n('view')
_rz(z,o8F,'class',14,e,s,gg)
var f9F=_n('text')
_rz(z,f9F,'class',15,e,s,gg)
var c0F=_oz(z,16,e,s,gg)
_(f9F,c0F)
_(o8F,f9F)
var hAG=_n('text')
var oBG=_oz(z,17,e,s,gg)
_(hAG,oBG)
_(o8F,hAG)
var cCG=_n('text')
_rz(z,cCG,'class',18,e,s,gg)
var oDG=_oz(z,19,e,s,gg)
_(cCG,oDG)
_(o8F,cCG)
_(x7F,o8F)
_(b5F,x7F)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,20,e,s,gg)){o6F.wxVkey=1
var lEG=_n('view')
_rz(z,lEG,'class',21,e,s,gg)
var aFG=_oz(z,22,e,s,gg)
_(lEG,aFG)
_(o6F,lEG)
}
o6F.wxXCkey=1
_(oXF,b5F)
_(cVF,oXF)
_(r,cVF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/feeds/index.wxml'] = [$gwx11_XC_7, './pages/video_channel/index/components/feeds/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/feeds/index.wxml'] = $gwx11_XC_7( './pages/video_channel/index/components/feeds/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/feeds/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"sku-container{box-sizing:border-box;width:",[0,345],";margin-right:",[0,20],";margin-bottom:",[0,20],";border-radius:",[0,16],";overflow:hidden;background:#fff;box-shadow:0 0 20px 0 hsla(0,0%,85.1%,.5)}\n.",[1],"sku-container .",[1],"sku-content{width:100%;height:",[0,345],"}\n.",[1],"sku-container .",[1],"sku-footer{padding:",[0,10]," ",[0,20]," ",[0,20],";background:#fff;width:100%;height:",[0,164],";box-sizing:border-box}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"sku-desc{height:",[0,80],";line-height:",[0,40],";font-size:",[0,28],";display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-flex-direction:row;flex-direction:row;-o-text-overflow:ellipsis;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;word-break:break-all}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"sku-from{margin-right:",[0,8],";padding:",[0,2]," ",[0,4],";text-align:center;font-size:",[0,20],";color:#fff;background:linear-gradient(135deg,#fa2c19,#fa6419);border-radius:4px}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"sku-name{font-family:PingFangSC;font-weight:600;color:#1a1a1a}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"price-wrap{margin-top:",[0,14],";display:-webkit-flex;display:flex;-webkit-align-items:baseline;align-items:baseline;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"price-tag{font-size:",[0,24],";font-family:JDZH-Regular;font-weight:400;color:#fa2c19}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"price{display:-webkit-flex;display:flex;-webkit-align-items:baseline;align-items:baseline;line-height:1;font-size:",[0,40],";color:#fa2c19}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"current-price{font-family:JDZH-Bold;max-width:",[0,200],"}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"line-price{display:inline-block;max-width:",[0,63],";line-height:1;margin-left:",[0,8],";font-size:",[0,24],";font-family:JDZH-Regular;font-weight:300;color:grey;text-decoration:line-through}\n.",[1],"sku-container .",[1],"sku-footer .",[1],"sku-tag{width:",[0,64],";height:",[0,32],";line-height:",[0,32],";text-align:center;background:#ffe8db;border-radius:",[0,4],";font-size:",[0,20],";font-family:PingFangSC;font-weight:400;color:#fa2c19}\n",],undefined,{path:"./pages/video_channel/index/components/feeds/index.wxss"});
}$gwx11_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_8 || [];
function gz$gwx11_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'taskStatus']])
Z([a,[3,'img-size guide-box flex-column '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'login'],[1,'not-login']]])
Z([3,'onClickRule'])
Z([a,[3,'rule-box flex-column '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'login-rule'],[1,'not-login-rule']]])
Z([3,'rule-text'])
Z([3,'活动规则'])
Z([a,[3,'live-name '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'login-top'],[1,'not-login-top']]])
Z([a,[[2,'||'],[[6],[[7],[3,'activityData']],[3,'videoName']],[1,'京东JD.COM']]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']]])
Z([a,[3,'reward-box product '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'product-login'],[1,'product-not-login']]])
Z([3,'product-image'])
Z([[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']])
Z([3,'product-name'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productName']],[1,'']]])
Z([[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'reward']])
Z([a,[3,'reward-box '],[[2,'?:'],[[2,'=='],[[7],[3,'taskStatus']],[1,2]],[1,'reward-login-top'],[1,'reward-not-top']]])
Z([3,'discount-box'])
Z([[2,'!='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
Z([3,'discount-unit'])
Z([3,'￥'])
Z([3,'discount-amount'])
Z([a,[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'reward']]])
Z([3,'discount-desc'])
Z([3,'hot-tag'])
Z([3,'discount-type'])
Z([a,[[2,'||'],[[6],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'京豆']],[1,'红包']],[1,'优惠券']]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']]],[1,'']]])
Z([[2,'=='],[[7],[3,'taskStatus']],[1,2]])
Z([a,[3,'step-panel flex-column '],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[1,''],[1,'not-product-task']]])
Z([3,'step-title-box step-1 flex-row'])
Z([3,'step-icons'])
Z([3,'step-tips'])
Z([3,'步骤1'])
Z([3,'step-name'])
Z([3,'如何截图？'])
Z([3,'task-step-1'])
Z([3,'openLiveChannel'])
Z([3,'box-contanier flex-column'])
Z([3,'example-msg'])
Z([3,'点击进入直播间'])
Z([3,'example-img-box'])
Z([3,'enter-live-img'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/200256/35/10462/3901/6153da6fEbdd1e359/bf1eab9d6a162d2a.png'])
Z([3,'example-img filter'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/202900/8/8800/9302/6153fe8eE3e089404/0548ba797306d035.png'])
Z([3,'img-size step-next'])
Z(z[36])
Z(z[37])
Z([3,'点图中按钮进入主页'])
Z(z[39])
Z([3,'example-img'])
Z([[2,'?:'],[[6],[[7],[3,'liveInfo']],[3,'isLiveClose']],[1,'https://img14.360buyimg.com/imagetools/jfs/t1/206163/3/8629/13043/6153dbf9Ec73477cb/3b3320f015d49b1c.png'],[1,'https://img14.360buyimg.com/imagetools/jfs/t1/205222/3/8626/12120/6153da6fE6d27ccf1/deea0156d6bac43b.png']])
Z(z[44])
Z(z[36])
Z(z[37])
Z([3,'点右上角关注并截屏'])
Z(z[39])
Z([3,'演示'])
Z(z[49])
Z([3,'//img14.360buyimg.com/imagetools/jfs/t1/93677/29/19160/13645/614aa344E21c2511d/dd11b32bc64cdac9.png'])
Z([3,'example-sub-img'])
Z([3,'//img14.360buyimg.com/imagetools/jfs/t1/199554/5/9325/6108/614aa573E256d40dc/66ad479edbb7959c.png'])
Z([3,'step-title-box step-2 flex-row'])
Z(z[29])
Z(z[30])
Z([3,'步骤2'])
Z(z[32])
Z([3,'如何领取福利？'])
Z([3,'upload-tips-box flex-column'])
Z([3,'upload-tips'])
Z([3,'在此上传已关注截图'])
Z([3,'task-step-2 flex-column'])
Z([3,'uploadImg'])
Z([3,'upload-btn-box'])
Z([3,'upload-btn'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/85201/27/19675/10035/614ac69aE68c35abc/18eea11de349a277.png'])
Z([3,'upload-sub'])
Z([3,'//img14.360buyimg.com/imagetools/jfs/t1/207145/36/1695/3645/614ac69bEb1c0663c/8b179ab68c20d306.png'])
Z([3,'task-panel flex-column'])
Z([3,'task-mini-img'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/137240/2/23801/7292/614b0146E594e9a37/de46676da4b5933a.png'])
Z([3,'onLoginTap'])
Z(z[72])
Z(z[73])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/210644/5/1644/12944/614b18edEb62a8b6c/afe6bda736f8a071.png'])
Z(z[75])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/207145/36/1695/3645/614ac69bEb1c0663c/8b179ab68c20d306.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_8=true;
var x=['./pages/video_channel/index/components/follow-guide/follow-guide.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_8_1()
var eHG=_v()
_(r,eHG)
if(_oz(z,0,e,s,gg)){eHG.wxVkey=1
var bIG=_n('view')
_rz(z,bIG,'class',1,e,s,gg)
var oLG=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var fMG=_n('text')
_rz(z,fMG,'class',4,e,s,gg)
var cNG=_oz(z,5,e,s,gg)
_(fMG,cNG)
_(oLG,fMG)
_(bIG,oLG)
var hOG=_n('text')
_rz(z,hOG,'class',6,e,s,gg)
var oPG=_oz(z,7,e,s,gg)
_(hOG,oPG)
_(bIG,hOG)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,8,e,s,gg)){oJG.wxVkey=1
var cQG=_n('view')
_rz(z,cQG,'class',9,e,s,gg)
var oRG=_mz(z,'image',['class',10,'src',1],[],e,s,gg)
_(cQG,oRG)
var lSG=_n('text')
_rz(z,lSG,'class',12,e,s,gg)
var aTG=_oz(z,13,e,s,gg)
_(lSG,aTG)
_(cQG,lSG)
_(oJG,cQG)
}
else if(_oz(z,14,e,s,gg)){oJG.wxVkey=2
var tUG=_n('view')
_rz(z,tUG,'class',15,e,s,gg)
var eVG=_n('view')
_rz(z,eVG,'class',16,e,s,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,17,e,s,gg)){bWG.wxVkey=1
var oXG=_n('text')
_rz(z,oXG,'class',18,e,s,gg)
var xYG=_oz(z,19,e,s,gg)
_(oXG,xYG)
_(bWG,oXG)
}
var oZG=_n('text')
_rz(z,oZG,'class',20,e,s,gg)
var f1G=_oz(z,21,e,s,gg)
_(oZG,f1G)
_(eVG,oZG)
bWG.wxXCkey=1
_(tUG,eVG)
var c2G=_n('view')
_rz(z,c2G,'class',22,e,s,gg)
var h3G=_n('view')
_rz(z,h3G,'class',23,e,s,gg)
_(c2G,h3G)
var o4G=_n('text')
_rz(z,o4G,'class',24,e,s,gg)
var c5G=_oz(z,25,e,s,gg)
_(o4G,c5G)
_(c2G,o4G)
_(tUG,c2G)
_(oJG,tUG)
}
var xKG=_v()
_(bIG,xKG)
if(_oz(z,26,e,s,gg)){xKG.wxVkey=1
var o6G=_n('view')
_rz(z,o6G,'class',27,e,s,gg)
var l7G=_n('view')
_rz(z,l7G,'class',28,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',29,e,s,gg)
_(l7G,a8G)
var t9G=_n('text')
_rz(z,t9G,'class',30,e,s,gg)
var e0G=_oz(z,31,e,s,gg)
_(t9G,e0G)
_(l7G,t9G)
var bAH=_n('text')
_rz(z,bAH,'class',32,e,s,gg)
var oBH=_oz(z,33,e,s,gg)
_(bAH,oBH)
_(l7G,bAH)
_(o6G,l7G)
var xCH=_n('view')
_rz(z,xCH,'class',34,e,s,gg)
var oDH=_mz(z,'view',['catchtap',35,'class',1],[],e,s,gg)
var fEH=_n('text')
_rz(z,fEH,'class',37,e,s,gg)
var cFH=_oz(z,38,e,s,gg)
_(fEH,cFH)
_(oDH,fEH)
var hGH=_n('view')
_rz(z,hGH,'class',39,e,s,gg)
var oHH=_mz(z,'image',['class',40,'src',1],[],e,s,gg)
_(hGH,oHH)
var cIH=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(hGH,cIH)
_(oDH,hGH)
_(xCH,oDH)
var oJH=_n('i')
_rz(z,oJH,'class',44,e,s,gg)
_(xCH,oJH)
var lKH=_n('view')
_rz(z,lKH,'class',45,e,s,gg)
var aLH=_n('text')
_rz(z,aLH,'class',46,e,s,gg)
var tMH=_oz(z,47,e,s,gg)
_(aLH,tMH)
_(lKH,aLH)
var eNH=_n('view')
_rz(z,eNH,'class',48,e,s,gg)
var bOH=_mz(z,'image',['class',49,'src',1],[],e,s,gg)
_(eNH,bOH)
_(lKH,eNH)
_(xCH,lKH)
var oPH=_n('i')
_rz(z,oPH,'class',51,e,s,gg)
_(xCH,oPH)
var xQH=_n('view')
_rz(z,xQH,'class',52,e,s,gg)
var oRH=_n('text')
_rz(z,oRH,'class',53,e,s,gg)
var fSH=_oz(z,54,e,s,gg)
_(oRH,fSH)
_(xQH,oRH)
var cTH=_n('view')
_rz(z,cTH,'class',55,e,s,gg)
var hUH=_mz(z,'image',['alt',56,'class',1,'src',2],[],e,s,gg)
_(cTH,hUH)
var oVH=_mz(z,'image',['class',59,'src',1],[],e,s,gg)
_(cTH,oVH)
_(xQH,cTH)
_(xCH,xQH)
_(o6G,xCH)
var cWH=_n('view')
_rz(z,cWH,'class',61,e,s,gg)
var oXH=_n('view')
_rz(z,oXH,'class',62,e,s,gg)
_(cWH,oXH)
var lYH=_n('text')
_rz(z,lYH,'class',63,e,s,gg)
var aZH=_oz(z,64,e,s,gg)
_(lYH,aZH)
_(cWH,lYH)
var t1H=_n('text')
_rz(z,t1H,'class',65,e,s,gg)
var e2H=_oz(z,66,e,s,gg)
_(t1H,e2H)
_(cWH,t1H)
_(o6G,cWH)
var b3H=_n('view')
_rz(z,b3H,'class',67,e,s,gg)
var o4H=_n('text')
_rz(z,o4H,'class',68,e,s,gg)
var x5H=_oz(z,69,e,s,gg)
_(o4H,x5H)
_(b3H,o4H)
_(o6G,b3H)
var o6H=_n('view')
_rz(z,o6H,'class',70,e,s,gg)
var f7H=_mz(z,'view',['catchtap',71,'class',1],[],e,s,gg)
var c8H=_mz(z,'image',['class',73,'src',1],[],e,s,gg)
_(f7H,c8H)
var h9H=_mz(z,'image',['class',75,'src',1],[],e,s,gg)
_(f7H,h9H)
_(o6H,f7H)
_(o6G,o6H)
_(xKG,o6G)
}
else{xKG.wxVkey=2
var o0H=_n('view')
_rz(z,o0H,'class',77,e,s,gg)
var cAI=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(o0H,cAI)
var oBI=_mz(z,'view',['catchtap',80,'class',1],[],e,s,gg)
var lCI=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
_(oBI,lCI)
var aDI=_mz(z,'image',['class',84,'src',1],[],e,s,gg)
_(oBI,aDI)
_(o0H,oBI)
_(xKG,o0H)
}
oJG.wxXCkey=1
xKG.wxXCkey=1
_(eHG,bIG)
}
eHG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxml'] = [$gwx11_XC_8, './pages/video_channel/index/components/follow-guide/follow-guide.wxml'];else __wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxml'] = $gwx11_XC_8( './pages/video_channel/index/components/follow-guide/follow-guide.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/follow-guide/follow-guide.wxss'] = setCssToHead([".",[1],"flex-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"img-size{background-repeat:no-repeat;background-size:100% 100%}\n.",[1],"guide-box{position:relative}\n.",[1],"guide-box .",[1],"login-top{left:",[0,262],";top:",[0,40],"}\n.",[1],"guide-box .",[1],"not-login-top{left:",[0,280],";top:",[0,176],"}\n.",[1],"guide-box .",[1],"live-name{position:absolute;width:",[0,182],";line-height:",[0,32],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#fff;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.",[1],"not-login{width:",[0,730],";height:",[0,1102],";min-width:",[0,730],";background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/205797/5/7951/100102/614d698fEecb51c06/1b6eef6d4b7c11cd.png)}\n.",[1],"login{width:",[0,698],";height:",[0,1210],";min-width:",[0,698],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/210450/13/2738/113217/6153ff7aE4f68a730/5cc83ef387e4b9a5.png)}\n.",[1],"reward-login-top{margin-top:",[0,64],"}\n.",[1],"reward-not-top{margin-top:",[0,248],";margin-bottom:",[0,64],"}\n.",[1],"reward-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"reward-box .",[1],"discount-box{-webkit-line-clamp:2;background-image:linear-gradient(180deg,#fffef9,#ffde84);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-family:JDZhengHT;font-weight:700}\n.",[1],"reward-box .",[1],"discount-box .",[1],"discount-unit{font-size:",[0,72],"}\n.",[1],"reward-box .",[1],"discount-box .",[1],"discount-amount{font-size:",[0,100],"}\n.",[1],"reward-box .",[1],"discount-desc{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:center;justify-content:center;margin-left:",[0,6],"}\n.",[1],"reward-box .",[1],"discount-desc .",[1],"hot-tag{width:",[0,86],";height:",[0,71],"}\n.",[1],"reward-box .",[1],"discount-desc .",[1],"discount-type{font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#fff;padding-bottom:",[0,16],"}\n.",[1],"product-not-login{margin-top:",[0,300],";margin-bottom:",[0,32],"}\n.",[1],"product-login{margin-top:",[0,158],";margin-bottom:",[0,42],"}\n.",[1],"not-product-task{margin-top:",[0,148],"}\n.",[1],"product{height:",[0,258],";width:",[0,208],";position:relative;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img14.360buyimg.com/imagetools/jfs/t1/110215/13/17856/5514/614d6bd0Ed46c3a51/3b8626be8ba8278e.png)}\n.",[1],"product .",[1],"product-name{width:",[0,168],";line-height:",[0,28],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#1a1a1a;text-align:center;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;position:absolute;bottom:",[0,18],";left:auto}\n.",[1],"product .",[1],"product-image{position:absolute;top:",[0,38],";left:",[0,32],";width:",[0,150],";height:",[0,150],"}\n.",[1],"login-rule{right:0;border-radius:0 ",[0,16]," 0 ",[0,16],"}\n.",[1],"not-login-rule{right:",[0,-10],";border-radius:",[0,32]," 0 0 ",[0,32],"}\n.",[1],"rule-box{z-index:10;position:absolute;top:0;background:#2b00c2;width:",[0,124],";height:",[0,44],"}\n.",[1],"rule-box .",[1],"rule-text{font-size:",[0,24],";font-family:PingFangSC;font-weight:600;text-align:center;margin-left:",[0,18],";color:#fff}\n.",[1],"task-panel{width:",[0,604],";height:",[0,400],";background-color:#fff;border:",[0,4]," solid #fff;border-radius:",[0,16],";padding-bottom:",[0,16],"}\n.",[1],"task-panel .",[1],"task-mini-img{margin-top:",[0,48],";margin-bottom:",[0,48],";width:",[0,200],";height:",[0,200],"}\n.",[1],"upload-btn-box{position:relative}\n.",[1],"upload-btn-box .",[1],"upload-btn{margin-top:",[0,20],";width:",[0,530],";height:",[0,94],"}\n.",[1],"upload-btn-box .",[1],"upload-sub{position:absolute;top:",[0,68],";right:",[0,42],";width:",[0,82],";height:",[0,112],";-webkit-animation:upload-scala 1s infinite;animation:upload-scala 1s infinite}\n.",[1],"step-panel{width:",[0,676],";height:",[0,626],";margin-left:",[0,4],";border:",[0,4]," solid #e46df2;background:linear-gradient(180deg,rgba(255,252,244,.3),rgba(255,236,180,.3)),linear-gradient(#fff,#fff);border-radius:",[0,16],"}\n.",[1],"step-panel .",[1],"flex-row{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:flex-start;justify-content:flex-start}\n.",[1],"step-panel .",[1],"step-title-box{height:",[0,64],";background:linear-gradient(90deg,#e765e2,#ff5e9a);border-radius:0 ",[0,100]," ",[0,100]," 0;line-height:",[0,32],";font-size:",[0,32],";font-family:PingFang-SC;position:relative;margin-left:",[0,-4],";margin-right:auto;padding-right:",[0,12],"}\n.",[1],"step-panel .",[1],"step-title-box .",[1],"step-icons{min-width:",[0,28],";left:",[0,-16],";top:",[0,-16],";position:absolute;width:",[0,28],";height:",[0,38],";background-size:100% 100%;background-repeat:no-repeat;background-image:url(//img14.360buyimg.com/imagetools/jfs/t1/197576/5/8998/1743/6145d5b7E7a6669e1/c1ceb30e84f6d6fd.png)}\n.",[1],"step-panel .",[1],"step-title-box .",[1],"step-tips{font-weight:700;color:#ffe886}\n.",[1],"step-panel .",[1],"step-title-box .",[1],"step-name{margin-left:",[0,8],";color:#fff}\n.",[1],"step-panel .",[1],"step-1{margin-top:",[0,24],"}\n.",[1],"step-panel .",[1],"step-2{margin-top:",[0,20],"}\n.",[1],"step-panel .",[1],"step-next{content:\x22 \x22;width:",[0,32],";height:",[0,32],";background-image:url(//img10.360buyimg.com/imagetools/jfs/t1/198493/7/8984/2677/6145d8ffE687269e7/d4b0b94102859b19.png)}\n.",[1],"step-panel .",[1],"task-step-1{width:",[0,676],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier{margin-top:",[0,20],";width:",[0,188],";height:",[0,294],";background:linear-gradient(0,rgba(255,248,233,.5),rgba(255,236,180,.6));border-radius:",[0,16],"}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier .",[1],"enter-live-img{z-index:2;top:",[0,36],";left:",[0,12],";width:",[0,138],";height:",[0,40],";position:absolute;-webkit-animation:upload-scala 1s infinite;animation:upload-scala 1s infinite}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier .",[1],"example-msg{margin:",[0,26]," ",[0,28]," auto ",[0,20],";line-height:",[0,38],";font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:#262626}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier .",[1],"filter{-webkit-filter:blur(",[0,2],");filter:blur(",[0,2],")}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier .",[1],"example-img{width:",[0,160],";height:",[0,154],"}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier .",[1],"example-img-box{margin:",[0,14]," auto ",[0,24],";position:relative}\n.",[1],"step-panel .",[1],"task-step-1 .",[1],"box-contanier .",[1],"example-sub-img{z-index:2;position:absolute;height:",[0,96],";width:",[0,96],";top:0;right:0;-webkit-transform:translate(",[0,38],",",[0,-42],");transform:translate(",[0,38],",",[0,-42],")}\n.",[1],"step-panel .",[1],"upload-tips-box{margin-top:",[0,24],";margin-bottom:0}\n.",[1],"step-panel .",[1],"task-step-2{margin-bottom:",[0,-48],";position:relative;margin-top:",[0,20],"}\n.",[1],"step-panel .",[1],"task-step-2 .",[1],"upload-tips{line-height:",[0,28],";font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:#262626}\n@-webkit-keyframes upload-scala{0%{-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(1.2);transform:scale(1.2)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes upload-scala{0%{-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(1.2);transform:scale(1.2)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}",],undefined,{path:"./pages/video_channel/index/components/follow-guide/follow-guide.wxss"});
}$gwx11_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_9 || [];
function gz$gwx11_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'help-error'])
Z([3,'img-size detail-head-img'])
Z([3,'detail-panel flex-column'])
Z([3,'help-error__head'])
Z([3,'help-error__head-img'])
Z([[6],[[7],[3,'errorInfo']],[3,'headPicUrl']])
Z([3,'help-error__head-text'])
Z([a,[[6],[[7],[3,'errorInfo']],[3,'nickName']],[3,'向你求助']])
Z([3,'help-error__img-dog'])
Z([[6],[[7],[3,'errorInfo']],[3,'icon']])
Z([3,'help-error__error-tips'])
Z([a,[[6],[[7],[3,'errorInfo']],[3,'tipText']]])
Z([[2,'=='],[[6],[[7],[3,'errorInfo']],[3,'type']],[1,3]])
Z([3,'onBtnTap'])
Z([3,'btn-share help-error__btn img-size'])
Z([3,'none'])
Z([3,'share'])
Z([a,[[6],[[7],[3,'errorInfo']],[3,'btnText']]])
Z(z[13])
Z([3,'help-error__btn img-size'])
Z([a,z[17][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_9=true;
var x=['./pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_9_1()
var eFI=_n('view')
_rz(z,eFI,'class',0,e,s,gg)
var bGI=_n('image')
_rz(z,bGI,'class',1,e,s,gg)
_(eFI,bGI)
var oHI=_n('view')
_rz(z,oHI,'class',2,e,s,gg)
var oJI=_n('view')
_rz(z,oJI,'class',3,e,s,gg)
var fKI=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oJI,fKI)
var cLI=_n('text')
_rz(z,cLI,'class',6,e,s,gg)
var hMI=_oz(z,7,e,s,gg)
_(cLI,hMI)
_(oJI,cLI)
_(oHI,oJI)
var oNI=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(oHI,oNI)
var cOI=_n('text')
_rz(z,cOI,'class',10,e,s,gg)
var oPI=_oz(z,11,e,s,gg)
_(cOI,oPI)
_(oHI,cOI)
var xII=_v()
_(oHI,xII)
if(_oz(z,12,e,s,gg)){xII.wxVkey=1
var lQI=_mz(z,'button',['bindtap',13,'class',1,'hoverClass',2,'openType',3],[],e,s,gg)
var aRI=_oz(z,17,e,s,gg)
_(lQI,aRI)
_(xII,lQI)
}
else{xII.wxVkey=2
var tSI=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var eTI=_oz(z,20,e,s,gg)
_(tSI,eTI)
_(xII,tSI)
}
xII.wxXCkey=1
_(eFI,oHI)
_(r,eFI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'] = [$gwx11_XC_9, './pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'];else __wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxml'] = $gwx11_XC_9( './pages/video_channel/index/components/help-error-cases/help-error-cases.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/help-error-cases/help-error-cases.wxss'] = setCssToHead([".",[1],"flex-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"btn-share{text-shadow:none;box-shadow:none;outline:none;border-radius:",[0,48],";background-color:transparent;border:0;-webkit-tap-highlight-color:rgba(0,0,0,0);-webkit-tap-highlight-color:transparent}\n.",[1],"btn-share:hover{border:none}\n.",[1],"btn-share:focus{outline:none}\n.",[1],"btn-share:after{display:none}\n.",[1],"img-size{background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"detail-head-img{width:",[0,542],";height:",[0,218],";min-height:",[0,218],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/89225/20/17014/19453/614d9920E0e1329bd/8bde9e2e835ec082.png)}\n.",[1],"detail-panel{position:relative;width:",[0,594],";background:linear-gradient(180deg,rgba(255,252,244,.3) 50%,rgba(255,236,180,.3)),linear-gradient(#fff,#fff);border:",[0,4]," solid #e46df2;border-radius:",[0,16],";margin-top:",[0,-12],"}\n.",[1],"help-error{-webkit-flex-direction:column;flex-direction:column}\n.",[1],"help-error,.",[1],"help-error__head{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"help-error__head{-webkit-justify-content:center;justify-content:center;margin-top:",[0,44],"}\n.",[1],"help-error__head-img{width:",[0,60],";height:",[0,60],";border:",[0,4]," solid #ede5d2;border-radius:100%}\n.",[1],"help-error__head-text{font-size:",[0,24],";font-family:PingFang-SC;font-weight:500;color:#8c8c8c;margin-left:",[0,10],"}\n.",[1],"help-error__img-dog{width:",[0,200],";height:",[0,200],";margin-top:",[0,32],"}\n.",[1],"help-error__error-tips{font-size:",[0,30],";font-family:PingFangSC;font-weight:600;color:#262626;margin-top:",[0,34],"}\n.",[1],"help-error__btn{width:",[0,470],";height:",[0,90],";min-height:",[0,90],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/197680/17/9853/8859/614d990aE654eaa49/ccc3369fcb335ab1.png);margin:",[0,36]," 0;text-align:center;line-height:",[0,90],";font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n",],undefined,{path:"./pages/video_channel/index/components/help-error-cases/help-error-cases.wxss"});
}$gwx11_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_10 || [];
function gz$gwx11_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'interact-task-dialog'])
Z([3,'none'])
Z([3,'false'])
Z([3,'dialog-warp'])
Z([a,[3,'dialog-content '],[[2,'?:'],[[7],[3,'show']],[1,'show'],[1,'hide']]])
Z([3,'dialog-container'])
Z([3,''])
Z(z[7])
Z([3,'img'])
Z(z[3])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/169274/9/22241/25668/61692781E755e3640/c310de49fdacc442.png'])
Z([3,'content'])
Z([3,'title'])
Z([3,'text'])
Z([3,'left'])
Z([3,'活动太火爆，请稍后尝试'])
Z([3,'right'])
Z([3,'image'])
Z(z[7])
Z(z[7])
Z(z[9])
Z(z[3])
Z(z[11])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/162389/7/25526/25461/61692915Ebf95ad5f/0855a20571de5ee0.png'])
Z([3,'onButtonClose'])
Z([3,'btn'])
Z([3,'shadow'])
Z(z[15])
Z([3,'我知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_10=true;
var x=['./pages/video_channel/index/components/interact-task/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_10_1()
var oVI=_v()
_(r,oVI)
if(_oz(z,0,e,s,gg)){oVI.wxVkey=1
var xWI=_mz(z,'view',['class',1,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var oXI=_n('view')
_rz(z,oXI,'class',4,e,s,gg)
_(xWI,oXI)
var fYI=_n('view')
_rz(z,fYI,'class',5,e,s,gg)
var cZI=_n('view')
_rz(z,cZI,'class',6,e,s,gg)
var h1I=_mz(z,'image',['binderror',7,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(cZI,h1I)
var o2I=_n('view')
_rz(z,o2I,'class',13,e,s,gg)
var c3I=_n('view')
_rz(z,c3I,'class',14,e,s,gg)
var o4I=_n('view')
_rz(z,o4I,'class',15,e,s,gg)
var l5I=_n('view')
_rz(z,l5I,'class',16,e,s,gg)
_(o4I,l5I)
var a6I=_n('text')
var t7I=_oz(z,17,e,s,gg)
_(a6I,t7I)
_(o4I,a6I)
var e8I=_n('view')
_rz(z,e8I,'class',18,e,s,gg)
_(o4I,e8I)
_(c3I,o4I)
_(o2I,c3I)
var b9I=_n('view')
_rz(z,b9I,'class',19,e,s,gg)
var o0I=_mz(z,'image',['binderror',20,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(b9I,o0I)
_(o2I,b9I)
var xAJ=_mz(z,'view',['bind:tap',26,'class',1],[],e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',28,e,s,gg)
var fCJ=_n('view')
_rz(z,fCJ,'class',29,e,s,gg)
var cDJ=_oz(z,30,e,s,gg)
_(fCJ,cDJ)
_(oBJ,fCJ)
_(xAJ,oBJ)
_(o2I,xAJ)
_(cZI,o2I)
_(fYI,cZI)
_(xWI,fYI)
_(oVI,xWI)
}
oVI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/interact-task/index.wxml'] = [$gwx11_XC_10, './pages/video_channel/index/components/interact-task/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/interact-task/index.wxml'] = $gwx11_XC_10( './pages/video_channel/index/components/interact-task/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/interact-task/index.wxss'] = setCssToHead([".",[1],"interact-task-dialog{position:fixed;width:100vw;height:100vh;top:0;left:0;right:0;bottom:0;z-index:1000;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"interact-task-dialog .",[1],"dialog-warp{position:absolute;width:100%;height:100%;background-color:rgba(0,0,0,.7)}\n.",[1],"interact-task-dialog .",[1],"dialog-content{opacity:0;-webkit-transform:scale(.5);transform:scale(.5)}\n.",[1],"interact-task-dialog .",[1],"dialog-content.",[1],"show{transition:all .5s ease-out;-webkit-transform:scale(1);transform:scale(1);opacity:1}\n.",[1],"interact-task-dialog .",[1],"dialog-content.",[1],"hide{transition:all .2s ease-out;opacity:0;-webkit-transform:scale(.5);transform:scale(.5)}\n.",[1],"dialog-container{position:relative;display:block}\n.",[1],"dialog-container .",[1],"img{display:block;margin:0 auto;width:",[0,566],";height:",[0,547],"}\n.",[1],"dialog-container .",[1],"content{position:absolute;width:",[0,566],";height:",[0,547],";top:0;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"dialog-container .",[1],"content .",[1],"title{margin-top:",[0,78],";height:",[0,48],";line-height:",[0,48],";text-align:center}\n.",[1],"dialog-container .",[1],"content .",[1],"title .",[1],"text{position:relative;background-image:linear-gradient(90deg,#b46c33,#ffc16f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:",[0,32],";font-family:PingFangSC;font-weight:500;color:#333}\n.",[1],"dialog-container .",[1],"content .",[1],"title .",[1],"text .",[1],"left,.",[1],"dialog-container .",[1],"content .",[1],"title .",[1],"text .",[1],"right{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,6],";height:",[0,6],";background-color:#ffa20a;border-radius:50%}\n.",[1],"dialog-container .",[1],"content .",[1],"title .",[1],"text .",[1],"left{left:",[0,80],"}\n.",[1],"dialog-container .",[1],"content .",[1],"title .",[1],"text .",[1],"right{right:",[0,80],"}\n.",[1],"dialog-container .",[1],"content .",[1],"image{margin-top:",[0,34],"}\n.",[1],"dialog-container .",[1],"content .",[1],"image .",[1],"img{display:block;margin:0 auto;width:",[0,196],";height:",[0,198],"}\n.",[1],"dialog-container .",[1],"content .",[1],"btn{margin:",[0,47]," auto 0;width:",[0,386],";height:",[0,70],";background:radial-gradient(circle at 50% 118.31%,rgba(255,228,146,.5) 0,rgba(255,242,202,.5) 100%);border-radius:",[0,35],";box-shadow:inset 0 ",[0,1]," ",[0,7]," 0 rgba(255,252,245,.6)}\n.",[1],"dialog-container .",[1],"content .",[1],"btn .",[1],"shadow{width:",[0,386],";height:",[0,75],";line-height:",[0,70],";text-align:center;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,37],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"dialog-container .",[1],"content .",[1],"btn .",[1],"shadow .",[1],"text{font-size:",[0,34],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n.",[1],"dialog-container .",[1],"close{margin-top:",[0,60],"}\n.",[1],"dialog-container .",[1],"close .",[1],"img{display:block;margin:0 auto;width:",[0,60],";height:",[0,60],"}\n",],undefined,{path:"./pages/video_channel/index/components/interact-task/index.wxss"});
}$gwx11_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_11 || [];
function gz$gwx11_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inviteStatus']])
Z([[7],[3,'ruleUrl']])
Z([3,'onClickRule'])
Z([3,'rule-box flex-column'])
Z([3,'rule-text'])
Z([3,'活动规则'])
Z([3,'img-size detail-head-img'])
Z([3,'detail-panel flex-column'])
Z([3,'img-size panel-title-box flex-column'])
Z([3,'text-ellipsis live-font panel-live-name'])
Z([a,[[2,'||'],[[6],[[7],[3,'inviteInfo']],[3,'videoName']],[1,'京东JD.COM']]])
Z([3,'onClickMyReward'])
Z([3,'panel-my-reward flex-column'])
Z([3,'my-reward-text'])
Z([3,'我的奖品'])
Z([3,'dialog-title'])
Z([3,'邀好友助力 再领福利'])
Z([[2,'=='],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']],[1,4]])
Z([3,'item-reward-box flex-column img-size'])
Z([3,'item-reward-box__img'])
Z([[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'productPic']])
Z([3,'item-reward-box__text'])
Z([a,[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'productName']]])
Z([[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'reward']])
Z([3,'reward-box'])
Z([3,'discount-box'])
Z([[2,'!='],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
Z([3,'discount-unit'])
Z([3,'￥'])
Z([3,'discount-amount'])
Z([a,[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'reward']]])
Z([3,'discount-desc'])
Z([3,'hot-tag'])
Z([3,'discount-type'])
Z([a,[[2,'||'],[[6],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'京豆']],[1,'红包']],[1,'优惠券']]],[[6],[[6],[[7],[3,'inviteInfo']],[3,'rewardInfo']],[3,'rewardType']]],[1,'']]])
Z([3,'middle-divide'])
Z([3,'arrows'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/204148/11/8930/1632/61555a7dE6889c413/9f529fed30e6ae16.png'])
Z([[2,'=='],[[7],[3,'inviteStatus']],[1,2]])
Z([3,'friend-text'])
Z([3,'助力成功！恭喜获得开奖机会'])
Z(z[39])
Z([3,'还差'])
Z([3,'color:#FF0632'])
Z([a,[[7],[3,'lastAssitLens']]])
Z([3,'位好友为你助力'])
Z(z[36])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/166543/27/22422/1683/61555a7dEcc1c4da8/b4f54f55db2d8360.png'])
Z([3,'scroll-container'])
Z([3,'invite-nums'])
Z([3,'avaItem'])
Z([[7],[3,'avatarList']])
Z([3,'index'])
Z([a,[3,'invite-nums__item '],[[2,'?:'],[[6],[[7],[3,'avaItem']],[3,'isAdd']],[1,''],[1,'protait']]])
Z([a,[3,'invite-nums__img '],[[2,'?:'],[[6],[[7],[3,'avaItem']],[3,'isAdd']],[1,'b-add'],[1,'b-pro']]])
Z([[2,'?:'],[[6],[[7],[3,'avaItem']],[3,'isAdd']],[1,'img__add'],[1,'img__portait']])
Z([[6],[[7],[3,'avaItem']],[3,'headPicUrl']])
Z([3,'invite-nums__text'])
Z([a,[[6],[[7],[3,'avaItem']],[3,'nickName']]])
Z(z[38])
Z([3,'onDrawTap'])
Z([3,'invite-btn img-size open-package'])
Z([3,'onShareInfo'])
Z([3,'btn-share invite-btn img-size common'])
Z([3,'none'])
Z([3,'share'])
Z([3,'分享领福利'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_11=true;
var x=['./pages/video_channel/index/components/invite-friend/invite-friend.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_11_1()
var oFJ=_v()
_(r,oFJ)
if(_oz(z,0,e,s,gg)){oFJ.wxVkey=1
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,1,e,s,gg)){cGJ.wxVkey=1
var oHJ=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var lIJ=_n('text')
_rz(z,lIJ,'class',4,e,s,gg)
var aJJ=_oz(z,5,e,s,gg)
_(lIJ,aJJ)
_(oHJ,lIJ)
_(cGJ,oHJ)
}
var tKJ=_n('image')
_rz(z,tKJ,'class',6,e,s,gg)
_(oFJ,tKJ)
var eLJ=_n('view')
_rz(z,eLJ,'class',7,e,s,gg)
var xOJ=_n('view')
_rz(z,xOJ,'class',8,e,s,gg)
var oPJ=_n('text')
_rz(z,oPJ,'class',9,e,s,gg)
var fQJ=_oz(z,10,e,s,gg)
_(oPJ,fQJ)
_(xOJ,oPJ)
_(eLJ,xOJ)
var cRJ=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var hSJ=_n('text')
_rz(z,hSJ,'class',13,e,s,gg)
var oTJ=_oz(z,14,e,s,gg)
_(hSJ,oTJ)
_(cRJ,hSJ)
_(eLJ,cRJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',15,e,s,gg)
var oVJ=_oz(z,16,e,s,gg)
_(cUJ,oVJ)
_(eLJ,cUJ)
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,17,e,s,gg)){bMJ.wxVkey=1
var lWJ=_n('view')
_rz(z,lWJ,'class',18,e,s,gg)
var aXJ=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(lWJ,aXJ)
var tYJ=_n('text')
_rz(z,tYJ,'class',21,e,s,gg)
var eZJ=_oz(z,22,e,s,gg)
_(tYJ,eZJ)
_(lWJ,tYJ)
_(bMJ,lWJ)
}
else if(_oz(z,23,e,s,gg)){bMJ.wxVkey=2
var b1J=_n('view')
_rz(z,b1J,'class',24,e,s,gg)
var o2J=_n('view')
_rz(z,o2J,'class',25,e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,26,e,s,gg)){x3J.wxVkey=1
var o4J=_n('text')
_rz(z,o4J,'class',27,e,s,gg)
var f5J=_oz(z,28,e,s,gg)
_(o4J,f5J)
_(x3J,o4J)
}
var c6J=_n('text')
_rz(z,c6J,'class',29,e,s,gg)
var h7J=_oz(z,30,e,s,gg)
_(c6J,h7J)
_(o2J,c6J)
x3J.wxXCkey=1
_(b1J,o2J)
var o8J=_n('view')
_rz(z,o8J,'class',31,e,s,gg)
var c9J=_n('view')
_rz(z,c9J,'class',32,e,s,gg)
_(o8J,c9J)
var o0J=_n('text')
_rz(z,o0J,'class',33,e,s,gg)
var lAK=_oz(z,34,e,s,gg)
_(o0J,lAK)
_(o8J,o0J)
_(b1J,o8J)
_(bMJ,b1J)
}
var aBK=_n('view')
_rz(z,aBK,'class',35,e,s,gg)
var eDK=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(aBK,eDK)
var tCK=_v()
_(aBK,tCK)
if(_oz(z,38,e,s,gg)){tCK.wxVkey=1
var bEK=_n('text')
_rz(z,bEK,'class',39,e,s,gg)
var oFK=_oz(z,40,e,s,gg)
_(bEK,oFK)
_(tCK,bEK)
}
else{tCK.wxVkey=2
var xGK=_n('text')
_rz(z,xGK,'class',41,e,s,gg)
var oHK=_oz(z,42,e,s,gg)
_(xGK,oHK)
var fIK=_n('text')
_rz(z,fIK,'style',43,e,s,gg)
var cJK=_oz(z,44,e,s,gg)
_(fIK,cJK)
_(xGK,fIK)
var hKK=_oz(z,45,e,s,gg)
_(xGK,hKK)
_(tCK,xGK)
}
var oLK=_mz(z,'image',['class',46,'src',1],[],e,s,gg)
_(aBK,oLK)
tCK.wxXCkey=1
_(eLJ,aBK)
var cMK=_n('view')
_rz(z,cMK,'class',48,e,s,gg)
var oNK=_mz(z,'scroll-view',['bounces',-1,'enhanced',-1,'scrollAnchoring',-1,'scrollX',-1,'class',49],[],e,s,gg)
var lOK=_v()
_(oNK,lOK)
var aPK=function(eRK,tQK,bSK,gg){
var xUK=_n('view')
_rz(z,xUK,'class',53,eRK,tQK,gg)
var oVK=_n('view')
_rz(z,oVK,'class',54,eRK,tQK,gg)
var fWK=_mz(z,'image',['class',55,'src',1],[],eRK,tQK,gg)
_(oVK,fWK)
_(xUK,oVK)
var cXK=_n('text')
_rz(z,cXK,'class',57,eRK,tQK,gg)
var hYK=_oz(z,58,eRK,tQK,gg)
_(cXK,hYK)
_(xUK,cXK)
_(bSK,xUK)
return bSK
}
lOK.wxXCkey=2
_2z(z,51,aPK,e,s,gg,lOK,'avaItem','index','index')
_(cMK,oNK)
_(eLJ,cMK)
var oNJ=_v()
_(eLJ,oNJ)
if(_oz(z,59,e,s,gg)){oNJ.wxVkey=1
var oZK=_mz(z,'view',['bindtap',60,'class',1],[],e,s,gg)
_(oNJ,oZK)
}
else{oNJ.wxVkey=2
var c1K=_mz(z,'button',['bindtap',62,'class',1,'hoverClass',2,'openType',3],[],e,s,gg)
var o2K=_oz(z,66,e,s,gg)
_(c1K,o2K)
_(oNJ,c1K)
}
bMJ.wxXCkey=1
oNJ.wxXCkey=1
_(oFJ,eLJ)
cGJ.wxXCkey=1
}
oFJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxml'] = [$gwx11_XC_11, './pages/video_channel/index/components/invite-friend/invite-friend.wxml'];else __wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxml'] = $gwx11_XC_11( './pages/video_channel/index/components/invite-friend/invite-friend.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/invite-friend/invite-friend.wxss'] = setCssToHead([".",[1],"img-size{background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"text-ellipsis{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.",[1],"live-font{line-height:",[0,56],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#fff;text-align:center}\n.",[1],"flex-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center}\n.",[1],"detail-head-img{width:",[0,542],";height:",[0,218],";margin-left:",[0,42],";min-height:",[0,218],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/89225/20/17014/19453/614d9920E0e1329bd/8bde9e2e835ec082.png)}\n.",[1],"rule-box{z-index:10;position:fixed;top:",[0,16],";right:0;background:#2b00c2;border-radius:86px 0 0 86px;width:",[0,124],";height:",[0,44],"}\n.",[1],"rule-box .",[1],"rule-text{margin-top:",[0,10],";margin-left:",[0,18],";line-height:",[0,24],";font-size:",[0,24],";font-family:PingFangSC;font-weight:600;text-align:center;color:#fff}\n.",[1],"detail-panel{position:relative;width:",[0,594],";background:linear-gradient(180deg,rgba(255,252,244,.3) 50%,rgba(255,236,180,.3)),linear-gradient(#fff,#fff);border:",[0,4]," solid #e46df2;border-radius:",[0,16],";margin-top:",[0,-12],"}\n.",[1],"detail-panel .",[1],"panel-title-box{height:",[0,56],";min-height:",[0,56],";width:",[0,341],";background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/110297/23/19460/1863/614d990aE3f1d54b9/538c0bd2731db3aa.png)}\n.",[1],"detail-panel .",[1],"panel-title-box .",[1],"panel-live-name{width:",[0,182],"}\n.",[1],"panel-my-reward{position:absolute;top:",[0,40],";right:",[0,-2],";width:",[0,124],";height:",[0,44],";background:linear-gradient(90deg,#ff5e9a,#e765e2);border-radius:",[0,86]," 0 0 ",[0,86],"}\n.",[1],"panel-my-reward .",[1],"my-reward-text{margin:",[0,10]," auto auto ",[0,18],";line-height:",[0,24],";font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"dialog-title{font-size:",[0,44],";font-family:PingFangSC;font-weight:600;color:#1a1a1a;margin-top:",[0,59],"}\n.",[1],"item-reward-box{width:",[0,208],";height:",[0,258],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/197258/24/10806/5514/61557d94Eb229f77d/b90388d908beccf6.png);margin-top:",[0,20],";margin-bottom:",[0,16],"}\n.",[1],"item-reward-box__img{width:",[0,160],";height:",[0,100],";margin-top:",[0,54],"}\n.",[1],"item-reward-box__text{font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#1a1a1a;margin-top:",[0,56],"}\n.",[1],"reward-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row}\n.",[1],"reward-box .",[1],"discount-box{-webkit-line-clamp:2;background-color:#ff0632;-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-family:JDZhengHT;font-weight:700}\n.",[1],"reward-box .",[1],"discount-box .",[1],"discount-unit{font-size:",[0,72],"}\n.",[1],"reward-box .",[1],"discount-box .",[1],"discount-amount{font-size:",[0,100],"}\n.",[1],"reward-box .",[1],"discount-desc{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:center;justify-content:center;margin-left:",[0,6],"}\n.",[1],"reward-box .",[1],"discount-desc .",[1],"hot-tag{width:",[0,86],";height:",[0,72],"}\n.",[1],"reward-box .",[1],"discount-desc .",[1],"discount-type{font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:grey;padding-bottom:",[0,16],"}\n.",[1],"middle-divide{display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"middle-divide .",[1],"arrows{width:",[0,60],";height:",[0,24],"}\n.",[1],"middle-divide .",[1],"friend-text{font-size:",[0,30],";font-family:PingFangSC;font-weight:400;color:#1a1a1a;margin:0 ",[0,20],"}\n.",[1],"scroll-container{margin-top:",[0,33],";max-width:",[0,350],"}\n.",[1],"scroll-container .",[1],"invite-nums{white-space:nowrap;width:100%;overflow-anchor:auto}\n.",[1],"scroll-container .",[1],"invite-nums .",[1],"protait:not(:first-child):before{background-color:#ff3b34}\n.",[1],"scroll-container .",[1],"invite-nums .",[1],"b-add{border-color:#ede5d2}\n.",[1],"scroll-container .",[1],"invite-nums .",[1],"b-pro{border-color:#fa3e36}\n.",[1],"scroll-container .",[1],"invite-nums__item{display:-webkit-inline-flex;display:inline-flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;position:relative}\n.",[1],"scroll-container .",[1],"invite-nums__item:not(:first-child){margin-left:",[0,52],"}\n.",[1],"scroll-container .",[1],"invite-nums__item:not(:first-child):before{content:\x22\x22;color:salmon;position:absolute;left:",[0,-52],";top:",[0,36],";width:",[0,52],";height:",[0,5],";background-color:#ede5d2}\n.",[1],"scroll-container .",[1],"invite-nums__img{width:",[0,70],";height:",[0,70],";background:linear-gradient(180deg,#ffd187,#f7a855);border:",[0,4]," solid;border-radius:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"scroll-container .",[1],"invite-nums__img:not(:first-child){background-color:#ff0632}\n.",[1],"scroll-container .",[1],"invite-nums__img .",[1],"img__portait{width:",[0,70],";height:",[0,70],";border-radius:100%}\n.",[1],"scroll-container .",[1],"invite-nums__img .",[1],"img__add{width:",[0,70],";height:",[0,70],"}\n.",[1],"scroll-container .",[1],"invite-nums__text{font-size:",[0,20],";font-family:PingFang-SC;font-weight:400;color:grey;margin-top:",[0,10],"}\n::-webkit-scrollbar{width:0;height:0;color:transparent}\n.",[1],"invite-btn{width:",[0,470],";height:",[0,84],";margin:",[0,48]," 0;text-align:center;line-height:",[0,84],";font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2);outline:none;-webkit-tap-highlight-color:rgba(0,0,0,0);-webkit-tap-highlight-color:transparent}\n.",[1],"common{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/197680/17/9853/8859/614d990aE654eaa49/ccc3369fcb335ab1.png)}\n.",[1],"open-package{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/201876/11/12183/7437/616ffcdaE38ccccea/e0d97738d015afe7.png)}\n.",[1],"btn-share{text-shadow:none;box-shadow:none;outline:none;border-radius:",[0,48],";background-color:transparent;border:0}\n.",[1],"btn-share:hover{border:none}\n.",[1],"btn-share:focus{outline:none}\n.",[1],"btn-share:after{display:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/video_channel/index/components/invite-friend/invite-friend.wxss:1:4722)",{path:"./pages/video_channel/index/components/invite-friend/invite-friend.wxss"});
}$gwx11_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
}$gwx11_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_13 || [];
function gz$gwx11_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'disable']],[1,0]])
Z([3,'major-book-container'])
Z([3,'handleContentClick'])
Z([3,'video-content'])
Z([[7],[3,'bookInfo']])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'bookInfo']],[3,'headUrl']],[3,');']])
Z([3,'reserve-tag'])
Z([3,'预告'])
Z([3,'bottom-tag'])
Z([3,'video-title ellipse'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'description']]])
Z([[6],[[7],[3,'bookInfo']],[3,'linkUrl']])
Z([3,'btn-more'])
Z([3,'\n                精彩抢先看\n                '])
Z([3,'btn-more-img'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/207734/15/1628/394/614addf3Eaebfc392/6d526943b5b5bb0f.png'])
Z([[2,'==='],[[6],[[7],[3,'bookInfo']],[3,'showFlag']],[1,'0']])
Z([3,'handleClick'])
Z([3,'video-actions'])
Z(z[4])
Z([3,'video-desc'])
Z([3,'video-number-name ellipse'])
Z([a,[[6],[[7],[3,'bookInfo']],[3,'nickname']]])
Z([3,'video-time'])
Z([[6],[[7],[3,'bookInfo']],[3,'startTimeStr']])
Z([3,'book-notice-img'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/162099/19/21970/1129/616eb749E1d3f0f4f/50151b7eec3a154a.png'])
Z([a,[3,'\n                '],[[6],[[7],[3,'bookInfo']],[3,'startTimeStr']],[3,'\n            ']])
Z([3,'button-primary'])
Z([[6],[[7],[3,'bookInfo']],[3,'reserveFlag']])
Z([3,'已预约'])
Z([[2,'!'],[[6],[[7],[3,'bookInfo']],[3,'reserveFlag']]])
Z([3,'预约'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_13=true;
var x=['./pages/video_channel/index/components/major-book-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_13_1()
var tIL=_v()
_(r,tIL)
if(_oz(z,0,e,s,gg)){tIL.wxVkey=1
var eJL=_n('view')
_rz(z,eJL,'class',1,e,s,gg)
var oLL=_mz(z,'view',['bindtap',2,'class',1,'data-bookinfo',2,'style',3],[],e,s,gg)
var xML=_n('view')
_rz(z,xML,'class',6,e,s,gg)
var oNL=_oz(z,7,e,s,gg)
_(xML,oNL)
_(oLL,xML)
var fOL=_n('view')
_rz(z,fOL,'class',8,e,s,gg)
var hQL=_n('view')
_rz(z,hQL,'class',9,e,s,gg)
var oRL=_oz(z,10,e,s,gg)
_(hQL,oRL)
_(fOL,hQL)
var cPL=_v()
_(fOL,cPL)
if(_oz(z,11,e,s,gg)){cPL.wxVkey=1
var cSL=_n('view')
_rz(z,cSL,'class',12,e,s,gg)
var oTL=_oz(z,13,e,s,gg)
_(cSL,oTL)
var lUL=_mz(z,'image',['class',14,'src',1],[],e,s,gg)
_(cSL,lUL)
_(cPL,cSL)
}
cPL.wxXCkey=1
_(oLL,fOL)
_(eJL,oLL)
var bKL=_v()
_(eJL,bKL)
if(_oz(z,16,e,s,gg)){bKL.wxVkey=1
var aVL=_mz(z,'view',['catchtap',17,'class',1,'data-bookinfo',2],[],e,s,gg)
var tWL=_n('view')
_rz(z,tWL,'class',20,e,s,gg)
var eXL=_n('view')
_rz(z,eXL,'class',21,e,s,gg)
var bYL=_oz(z,22,e,s,gg)
_(eXL,bYL)
_(tWL,eXL)
var oZL=_n('view')
_rz(z,oZL,'class',23,e,s,gg)
var x1L=_v()
_(oZL,x1L)
if(_oz(z,24,e,s,gg)){x1L.wxVkey=1
var o2L=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(x1L,o2L)
}
var f3L=_oz(z,27,e,s,gg)
_(oZL,f3L)
x1L.wxXCkey=1
_(tWL,oZL)
_(aVL,tWL)
var c4L=_n('view')
_rz(z,c4L,'class',28,e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,29,e,s,gg)){h5L.wxVkey=1
var c7L=_n('text')
var o8L=_oz(z,30,e,s,gg)
_(c7L,o8L)
_(h5L,c7L)
}
var o6L=_v()
_(c4L,o6L)
if(_oz(z,31,e,s,gg)){o6L.wxVkey=1
var l9L=_n('text')
var a0L=_oz(z,32,e,s,gg)
_(l9L,a0L)
_(o6L,l9L)
}
h5L.wxXCkey=1
o6L.wxXCkey=1
_(aVL,c4L)
_(bKL,aVL)
}
bKL.wxXCkey=1
_(tIL,eJL)
}
tIL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/major-book-video/index.wxml'] = [$gwx11_XC_13, './pages/video_channel/index/components/major-book-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/major-book-video/index.wxml'] = $gwx11_XC_13( './pages/video_channel/index/components/major-book-video/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/major-book-video/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"major-book-container{box-sizing:border-box;-webkit-flex:1;flex:1;border-radius:",[0,16],";background-color:#fff;box-shadow:0 0 20px 0 hsla(0,0%,76.9%,.5)}\n.",[1],"major-book-container,.",[1],"major-book-container .",[1],"video-content{position:relative;width:100%;overflow:hidden;background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"major-book-container .",[1],"video-content{height:",[0,410],";border-bottom-right-radius:",[0,16],"}\n.",[1],"major-book-container .",[1],"video-content .",[1],"reserve-tag{position:absolute;top:0;left:0;width:",[0,56],";height:",[0,36],";line-height:",[0,36],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/205630/6/7533/1079/614ad8b6E5cd0aa5f/d98943ca379ded51.png)}\n.",[1],"major-book-container .",[1],"video-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:100%;height:",[0,90],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:flex-end;align-items:flex-end;-webkit-justify-content:space-between;justify-content:space-between;background:linear-gradient(180deg,transparent,rgba(0,0,0,.66))}\n.",[1],"major-book-container .",[1],"video-content .",[1],"bottom-tag .",[1],"video-title{width:",[0,264],";height:",[0,50],";line-height:",[0,50],";padding-left:",[0,34],";padding-right:",[0,10],";box-sizing:border-box;background:url(https://img10.360buyimg.com/imagetools/jfs/t1/132695/25/18268/2228/614c7576E6f11ee56/ec75180534469abd.png);background-size:100% 100%;background-repeat:no-repeat;font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"major-book-container .",[1],"video-content .",[1],"bottom-tag .",[1],"btn-more{margin-bottom:",[0,18],";margin-right:",[0,24],";width:",[0,140],";height:",[0,32],";line-height:",[0,32],";text-align:center;color:hsla(0,0%,100%,.9);background:rgba(35,35,35,.5);font-size:",[0,20],";font-family:PingFangSC;font-weight:400;border-radius:",[0,16],"}\n.",[1],"major-book-container .",[1],"video-content .",[1],"bottom-tag .",[1],"btn-more-img{width:",[0,9],";height:",[0,15],"}\n.",[1],"major-book-container .",[1],"video-actions{position:relative;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;padding-left:",[0,24],";padding-right:",[0,30],";height:",[0,104],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#222}\n.",[1],"major-book-container .",[1],"video-actions .",[1],"book-notice-img{width:",[0,20],";height:",[0,20],"}\n.",[1],"major-book-container .",[1],"video-actions .",[1],"video-desc{max-width:",[0,520],"}\n.",[1],"major-book-container .",[1],"video-actions .",[1],"video-time{font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#f33}\n.",[1],"major-book-container .",[1],"video-actions .",[1],"button-primary{width:",[0,119],";height:",[0,50],";line-height:",[0,50],";text-align:center;font-size:",[0,22],";font-family:PingFangSC;font-weight:600;color:#fff9e6;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:25px;box-shadow:0 2px 10px 0 rgba(250,167,155,.6),inset 0 -1px 6px 0 hsla(0,0%,100%,.6)}\n",],undefined,{path:"./pages/video_channel/index/components/major-book-video/index.wxss"});
}$gwx11_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_14 || [];
function gz$gwx11_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'major-video-container'])
Z([[6],[[7],[3,'liveInfo']],[3,'liveSkus']])
Z([3,'handleClick'])
Z([3,'major-video-sku-container'])
Z([[7],[3,'liveInfo']])
Z([3,'video-right'])
Z([3,'video-icon'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/206636/8/1868/1516/614c2ec2Ea73d3d9e/5ac79c58710fec62.png'])
Z([3,'video-desc'])
Z([3,'video-number-name'])
Z([a,[[6],[[7],[3,'liveInfo']],[3,'nickname']]])
Z([3,'video-desc-desc ellipse'])
Z([a,[[6],[[7],[3,'liveInfo']],[3,'description']]])
Z([3,'sku-wrap no-scroll'])
Z(z[1])
Z([3,'*this'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([3,'sku-item'])
Z([3,'sku-img'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([3,'sku-price'])
Z([a,[3,'￥'],[[12],[[6],[[7],[3,'majorLiveHandle']],[3,'dealPrice']],[[5],[[6],[[7],[3,'item']],[3,'pPrice']]]]])
Z([3,'video-left'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'liveInfo']],[3,'headUrl']],[3,');']])
Z([3,'img-wrap'])
Z([3,'img'])
Z([3,'widthFix'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/203066/38/5123/1162/6135d9eeEa915a757/39b8395a4c4abf00.png'])
Z([3,'live-img'])
Z([3,'animate'])
Z([3,'hand'])
Z(z[25])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/201205/36/8691/452/61543313E923501a8/51e406fba3fb33cf.png'])
Z([[2,'!'],[[6],[[7],[3,'liveInfo']],[3,'liveSkus']]])
Z(z[2])
Z([3,'major-video-no-sku-container'])
Z(z[4])
Z([a,z[23][1],z[23][2],z[23][3]])
Z(z[24])
Z(z[25])
Z(z[26])
Z(z[27])
Z([3,'bottom-desc'])
Z([3,'ellipse'])
Z([3,'width:510rpx'])
Z([3,'live-name ellipse'])
Z([a,z[10][1]])
Z([3,'live-theme ellipse'])
Z([a,z[12][1]])
Z(z[28])
Z(z[29])
Z([3,'hand-wrap'])
Z(z[30])
Z(z[25])
Z(z[32])
Z([3,'image-warp'])
Z(z[55])
Z([[6],[[7],[3,'liveInfo']],[3,'feedId']])
Z([[6],[[7],[3,'liveInfo']],[3,'channelId']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_14=true;
var x=['./pages/video_channel/index/components/major-live-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_14_1()
var eBM=_n('view')
_rz(z,eBM,'class',0,e,s,gg)
var bCM=_v()
_(eBM,bCM)
if(_oz(z,1,e,s,gg)){bCM.wxVkey=1
var xEM=_mz(z,'view',['bindtap',2,'class',1,'data-liveinfo',2],[],e,s,gg)
var oFM=_n('view')
_rz(z,oFM,'class',5,e,s,gg)
var fGM=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oFM,fGM)
var cHM=_n('view')
_rz(z,cHM,'class',8,e,s,gg)
var hIM=_n('view')
_rz(z,hIM,'class',9,e,s,gg)
var oJM=_oz(z,10,e,s,gg)
_(hIM,oJM)
_(cHM,hIM)
var cKM=_n('view')
_rz(z,cKM,'class',11,e,s,gg)
var oLM=_oz(z,12,e,s,gg)
_(cKM,oLM)
_(cHM,cKM)
_(oFM,cHM)
var lMM=_n('view')
_rz(z,lMM,'class',13,e,s,gg)
var aNM=_v()
_(lMM,aNM)
var tOM=function(bQM,ePM,oRM,gg){
var oTM=_v()
_(oRM,oTM)
if(_oz(z,16,bQM,ePM,gg)){oTM.wxVkey=1
var fUM=_n('view')
_rz(z,fUM,'class',17,bQM,ePM,gg)
var cVM=_mz(z,'image',['class',18,'src',1],[],bQM,ePM,gg)
_(fUM,cVM)
var hWM=_n('view')
_rz(z,hWM,'class',20,bQM,ePM,gg)
var oXM=_oz(z,21,bQM,ePM,gg)
_(hWM,oXM)
_(fUM,hWM)
_(oTM,fUM)
}
oTM.wxXCkey=1
return oRM
}
aNM.wxXCkey=2
_2z(z,14,tOM,e,s,gg,aNM,'item','index','*this')
_(oFM,lMM)
_(xEM,oFM)
var cYM=_mz(z,'view',['class',22,'style',1],[],e,s,gg)
var oZM=_n('view')
_rz(z,oZM,'class',24,e,s,gg)
var l1M=_mz(z,'image',['class',25,'mode',1,'src',2],[],e,s,gg)
_(oZM,l1M)
_(cYM,oZM)
var a2M=_n('view')
_rz(z,a2M,'class',28,e,s,gg)
var t3M=_n('view')
_rz(z,t3M,'class',29,e,s,gg)
_(a2M,t3M)
_(cYM,a2M)
var e4M=_n('view')
_rz(z,e4M,'class',30,e,s,gg)
var b5M=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(e4M,b5M)
_(cYM,e4M)
_(xEM,cYM)
_(bCM,xEM)
}
var oDM=_v()
_(eBM,oDM)
if(_oz(z,33,e,s,gg)){oDM.wxVkey=1
var o6M=_mz(z,'view',['bindtap',34,'class',1,'data-liveinfo',2,'style',3],[],e,s,gg)
var x7M=_n('view')
_rz(z,x7M,'class',38,e,s,gg)
var o8M=_mz(z,'image',['class',39,'mode',1,'src',2],[],e,s,gg)
_(x7M,o8M)
_(o6M,x7M)
var f9M=_n('view')
_rz(z,f9M,'class',42,e,s,gg)
var c0M=_mz(z,'view',['class',43,'style',1],[],e,s,gg)
var hAN=_n('view')
_rz(z,hAN,'class',45,e,s,gg)
var oBN=_oz(z,46,e,s,gg)
_(hAN,oBN)
_(c0M,hAN)
var cCN=_n('view')
_rz(z,cCN,'class',47,e,s,gg)
var oDN=_oz(z,48,e,s,gg)
_(cCN,oDN)
_(c0M,cCN)
_(f9M,c0M)
_(o6M,f9M)
var lEN=_n('view')
_rz(z,lEN,'class',49,e,s,gg)
var aFN=_n('view')
_rz(z,aFN,'class',50,e,s,gg)
_(lEN,aFN)
_(o6M,lEN)
var tGN=_n('view')
_rz(z,tGN,'class',51,e,s,gg)
var eHN=_n('view')
_rz(z,eHN,'class',52,e,s,gg)
var bIN=_mz(z,'image',['class',53,'src',1],[],e,s,gg)
_(eHN,bIN)
_(tGN,eHN)
_(o6M,tGN)
_(oDM,o6M)
}
var oJN=_n('View')
_rz(z,oJN,'class',55,e,s,gg)
var xKN=_mz(z,'channel-live',['class',56,'feedId',1,'finderUserName',2],[],e,s,gg)
_(oJN,xKN)
_(eBM,oJN)
bCM.wxXCkey=1
oDM.wxXCkey=1
_(r,eBM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/major-live-video/index.wxml'] = [$gwx11_XC_14, './pages/video_channel/index/components/major-live-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/major-live-video/index.wxml'] = $gwx11_XC_14( './pages/video_channel/index/components/major-live-video/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/major-live-video/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],"@-webkit-keyframes myAnimation{0%{background-position:0 0}\n2.94%{background-position:-140px 0}\n5.88%{background-position:-280px 0}\n8.82%{background-position:-420px 0}\n11.76%{background-position:-560px 0}\n14.71%{background-position:-700px 0}\n17.65%{background-position:-840px 0}\n20.59%{background-position:-980px 0}\n23.53%{background-position:-1120px 0}\n26.47%{background-position:-1260px 0}\n29.41%{background-position:-1400px 0}\n32.35%{background-position:-1540px 0}\n35.29%{background-position:-1680px 0}\n38.24%{background-position:-1820px 0}\n41.18%{background-position:-1960px 0}\n44.12%{background-position:-2100px 0}\n47.06%{background-position:-2240px 0}\n50.00%{background-position:-2380px 0}\n52.94%{background-position:-2520px 0}\n55.88%{background-position:-2660px 0}\n58.82%{background-position:-2800px 0}\n61.76%{background-position:-2940px 0}\n64.71%{background-position:-3080px 0}\n67.65%{background-position:-3220px 0}\n70.59%{background-position:-3360px 0}\n73.53%{background-position:-3500px 0}\n76.47%{background-position:-3640px 0}\n79.41%{background-position:-3780px 0}\n82.35%{background-position:-3920px 0}\n85.29%{background-position:-4060px 0}\n88.24%{background-position:-4200px 0}\n91.18%{background-position:-4340px 0}\n94.12%{background-position:-4480px 0}\n97.06%{background-position:-4620px 0}\n100.00%{background-position:-4760px 0}\n}@keyframes myAnimation{0%{background-position:0 0}\n2.94%{background-position:-140px 0}\n5.88%{background-position:-280px 0}\n8.82%{background-position:-420px 0}\n11.76%{background-position:-560px 0}\n14.71%{background-position:-700px 0}\n17.65%{background-position:-840px 0}\n20.59%{background-position:-980px 0}\n23.53%{background-position:-1120px 0}\n26.47%{background-position:-1260px 0}\n29.41%{background-position:-1400px 0}\n32.35%{background-position:-1540px 0}\n35.29%{background-position:-1680px 0}\n38.24%{background-position:-1820px 0}\n41.18%{background-position:-1960px 0}\n44.12%{background-position:-2100px 0}\n47.06%{background-position:-2240px 0}\n50.00%{background-position:-2380px 0}\n52.94%{background-position:-2520px 0}\n55.88%{background-position:-2660px 0}\n58.82%{background-position:-2800px 0}\n61.76%{background-position:-2940px 0}\n64.71%{background-position:-3080px 0}\n67.65%{background-position:-3220px 0}\n70.59%{background-position:-3360px 0}\n73.53%{background-position:-3500px 0}\n76.47%{background-position:-3640px 0}\n79.41%{background-position:-3780px 0}\n82.35%{background-position:-3920px 0}\n85.29%{background-position:-4060px 0}\n88.24%{background-position:-4200px 0}\n91.18%{background-position:-4340px 0}\n94.12%{background-position:-4480px 0}\n97.06%{background-position:-4620px 0}\n100.00%{background-position:-4760px 0}\n}.",[1],"live-img{position:absolute;right:-33px;bottom:",[0,62],"}\n.",[1],"live-img .",[1],"animate{width:140px;height:200px;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/138211/4/23553/152895/61543321E7636a3c6/a0e44c2a0a604592.png);-webkit-animation:myAnimation 1.4s steps(1) infinite;animation:myAnimation 1.4s steps(1) infinite}\n.",[1],"hand{position:absolute;right:",[0,16],";bottom:",[0,20],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;width:",[0,42],";height:",[0,42],";border-radius:",[0,42],";background:#030303;opacity:1}\n.",[1],"hand .",[1],"img{width:",[0,22],";height:",[0,22],"}\n.",[1],"major-video-sku-container{position:relative;padding:",[0,26]," 0 0;width:100%}\n.",[1],"major-video-sku-container .",[1],"video-left{position:absolute;top:0;left:0;width:",[0,377],";height:",[0,402],";background-size:100% 100%;border-radius:",[0,16],"}\n.",[1],"major-video-sku-container .",[1],"video-left .",[1],"bottom-tag{position:absolute;bottom:0;right:0;width:100%;height:",[0,90],"}\n.",[1],"major-video-sku-container .",[1],"video-right{position:relative;box-sizing:border-box;margin-right:",[0,20],";margin-left:",[0,83],";padding-top:",[0,28],";padding-left:",[0,318],";padding-right:",[0,22],";width:",[0,627],";height:",[0,407],";background:linear-gradient(180deg,#ffddda,#fff);box-shadow:0 ",[0,10]," ",[0,50]," 0 rgba(0,0,0,.1);border-radius:",[0,16],"}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"video-icon{position:absolute;top:0;right:0;width:",[0,50],";height:",[0,50],"}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"video-time{font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#f33}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"video-desc .",[1],"video-number-name{line-height:1;font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#000}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"video-desc .",[1],"video-desc-desc{line-height:1;min-height:",[0,27],";margin-top:",[0,16],";font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:#000}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"sku-wrap{margin-top:",[0,102],";margin-right:",[0,-15],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap;overflow-x:auto;overflow-y:hidden}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"sku-item{margin-right:",[0,15],"}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"sku-item .",[1],"sku-img{width:",[0,135],";height:",[0,135],";border-radius:",[0,16],"}\n.",[1],"major-video-sku-container .",[1],"video-right .",[1],"sku-item .",[1],"sku-price{text-align:center;font-size:",[0,28],";font-family:JDZhengHT-Regular;font-weight:400;color:#e8220e}\n.",[1],"major-video-no-sku-container{margin:0 auto;position:relative;width:",[0,710],";height:",[0,420],";box-sizing:border-box;background-size:100% 100%;background-repeat:no-repeat;border-radius:",[0,16],";overflow:hidden}\n.",[1],"major-video-no-sku-container .",[1],"bottom-desc{position:absolute;bottom:0;width:100%;height:",[0,113],";padding:",[0,25]," ",[0,20],";box-sizing:border-box;background:linear-gradient(180deg,transparent,rgba(0,0,0,.66))}\n.",[1],"major-video-no-sku-container .",[1],"bottom-desc .",[1],"live-name{margin-bottom:",[0,16],";line-height:1;font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#fff}\n.",[1],"major-video-no-sku-container .",[1],"bottom-desc .",[1],"live-theme{line-height:1;font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:#fff}\n.",[1],"major-video-no-sku-container .",[1],"hand-wrap{position:absolute;width:",[0,100],";right:0;bottom:",[0,20],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"major-video-no-sku-container .",[1],"hand-wrap .",[1],"hand{position:static;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;width:",[0,42],";height:",[0,42],";border-radius:",[0,42],";background:#030303;opacity:1}\n.",[1],"major-video-no-sku-container .",[1],"hand-wrap .",[1],"hand .",[1],"img{width:",[0,22],";height:",[0,22],"}\n.",[1],"image-wrap{width:",[0,710],";height:",[0,420],"}\n",],undefined,{path:"./pages/video_channel/index/components/major-live-video/index.wxss"});
}$gwx11_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_15 || [];
function gz$gwx11_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'couponItem'])
Z([3,'coupon-wrap'])
Z([3,'coupon-left flex-column'])
Z([3,'coupon-discount-box'])
Z([a,[3,'coupon-symbol '],[[2,'?:'],[[7],[3,'isMax']],[1,'big-symbol'],[1,'']]])
Z([3,'￥'])
Z([a,[3,'coupon-discount '],[[2,'?:'],[[7],[3,'isMax']],[1,'big-discount'],[1,'']]])
Z([a,[[7],[3,'quota']]])
Z([3,'coupon-right flex-column'])
Z([[7],[3,'useRange']])
Z([3,'coupon-tag-box flex-column'])
Z([3,'coupon-tag text-ellipsis'])
Z([a,[[7],[3,'useRange']]])
Z([3,'coupon-content flex-column'])
Z([3,'coupon-qoate text-ellipsis'])
Z([a,[[7],[3,'usageThreshold']]])
Z([[7],[3,'useTimeRange']])
Z([3,'coupon-valid-time'])
Z([a,[3,'有效期'],[[7],[3,'useTimeRange']]])
Z([3,'productItem'])
Z([3,'reward-product-warp flex-column'])
Z([3,'produt-image-box'])
Z([3,'reward-product-image'])
Z([[7],[3,'productPic']])
Z([3,'reward-product-name'])
Z([a,[[7],[3,'productName']],[3,'*1']])
Z([3,'discountItem'])
Z([[7],[3,'reward']])
Z([3,'detail-discount-box'])
Z([[2,'!='],[[7],[3,'type']],[1,1]])
Z([3,'discount-font detail-discount-unit'])
Z(z[5])
Z([3,'discount-font detail-discount-amount'])
Z([a,[[7],[3,'reward']]])
Z([3,'detail-discount-type'])
Z([a,[[7],[3,'unitName']]])
Z([[7],[3,'validTime']])
Z([3,'valid-time'])
Z([a,[3,'有效期 '],[[7],[3,'validTime']]])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,1]])
Z([3,'img-size open-package-mask flex-column'])
Z([3,'onClickRule'])
Z([3,'rule-box flex-column rewardStatus1'])
Z([3,'rule-text rule-text1'])
Z([3,'活动规则'])
Z([3,'text-ellipsis live-font live-name'])
Z([a,[[2,'||'],[[6],[[7],[3,'activityData']],[3,'videoName']],[1,'京东 JD.COM']]])
Z([3,'open-tips-box flex-column'])
Z([3,'恭喜你成为粉丝'])
Z([3,'快开奖吧！'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,4]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']]])
Z([3,'reward-box product'])
Z([3,'product-image'])
Z([[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productPic']])
Z([3,'product-name'])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'productName']],[1,'']]])
Z([3,'reward-box'])
Z([3,'discount-box'])
Z([[2,'!='],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']],[1,1]])
Z([3,'discount-unit'])
Z(z[5])
Z([3,'discount-amount'])
Z([a,[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'reward']]])
Z([3,'discount-desc'])
Z([3,'hot-tag'])
Z([3,'discount-type'])
Z([a,[[2,'||'],[[6],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'京豆']],[1,'红包']],[1,'优惠券']]],[[6],[[6],[[7],[3,'activityData']],[3,'rewardInfo']],[3,'rewardType']]],[1,'']]])
Z([3,'onDrawReward'])
Z([3,'upload-btn'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/93754/33/18410/10403/614d4675Ebd626ac9/b5753b7714a542c4.png'])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,2]])
Z([3,'img-size detail-head-img'])
Z([3,'margin-left: 42rpx;'])
Z([3,'detail-panel flex-column list-detail'])
Z([3,'justify-content: normal;'])
Z([3,'list-title-box'])
Z([3,'list-title-label'])
Z([3,'我的奖品'])
Z([3,'list-count-box'])
Z([3,'共'])
Z([3,'list-count-number'])
Z([a,[[6],[[7],[3,'rewardList']],[3,'length']]])
Z([3,'个'])
Z([[6],[[7],[3,'rewardList']],[3,'length']])
Z([3,'list-scroll'])
Z([3,'rewardItem'])
Z([[7],[3,'rewardList']])
Z([3,'index'])
Z([3,'list-item-box'])
Z([3,'item-icon-box'])
Z([3,'list-item-icon'])
Z([[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'icon']],[[6],[[7],[3,'rewardItem']],[3,'productPic']]])
Z([3,'list-item-content flex-column'])
Z([3,'text-ellipsis list-item-title'])
Z([a,[3,'\n                            '],[[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'title']],[[6],[[7],[3,'rewardItem']],[3,'productName']]],[3,'\n                        ']])
Z([[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'secondTitle']],[[6],[[7],[3,'rewardItem']],[3,'productDesc']]])
Z([3,'text-ellipsis list-item-desc'])
Z([a,[[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'secondTitle']],[[6],[[7],[3,'rewardItem']],[3,'productDesc']]]])
Z([3,'list-item-time'])
Z([a,[[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'validTime']],[1,'']]])
Z([3,'onItemTap'])
Z([3,'img-size list-item-btn-box flex-column'])
Z([[6],[[7],[3,'rewardItem']],[3,'addressInfo']])
Z([[6],[[7],[3,'rewardItem']],[3,'rewardType']])
Z([[6],[[7],[3,'rewardItem']],[3,'jumpUrl']])
Z([a,z[94][3],[[2,'||'],[[6],[[7],[3,'rewardItem']],[3,'btnText']],[1,'去查看']],[3,'\n                    ']])
Z([3,'list-empty-box flex-column'])
Z([3,'list-empty-img'])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/201236/11/8774/10399/61516fefEa5680e3b/75f91a5683f4ce0e.png'])
Z([3,'list-empty-label'])
Z([3,'还没有获得奖品哦~'])
Z([[2,'=='],[[7],[3,'rewardStatus']],[1,3]])
Z(z[71])
Z([3,'detail-panel flex-column'])
Z([3,'img-size panel-title-box flex-column'])
Z([3,'text-ellipsis live-font panel-live-name'])
Z([a,[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'activityData']],[3,'videoName']],[[6],[[7],[3,'liveInfo']],[3,'videoName']]],[[7],[3,'videoName']]],[1,'']]])
Z([3,'onClickMyReward'])
Z([3,'panel-my-reward flex-column'])
Z([3,'my-reward-text'])
Z(z[77])
Z([[2,'=='],[[7],[3,'rewardType']],[[2,'-'],[1,2]]])
Z([3,'panel-tips'])
Z([3,'奖品查询中，稍后再试'])
Z(z[122])
Z([a,[[2,'?:'],[[2,'<='],[[7],[3,'rewardType']],[1,0]],[1,'很遗憾，未中奖'],[1,'恭喜获得']]])
Z([[2,'=='],[[7],[3,'rewardType']],[1,3]])
Z([[10],[[7],[3,'couponInfo']]])
Z(z[0])
Z([[2,'=='],[[7],[3,'rewardType']],[1,4]])
Z([[10],[[7],[3,'productInfo']]])
Z(z[19])
Z([[2,'||'],[[2,'=='],[[7],[3,'rewardType']],[1,1]],[[2,'=='],[[7],[3,'rewardType']],[1,2]]])
Z([[10],[[7],[3,'discountItem']]])
Z(z[26])
Z([3,'not-have-reward'])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/207238/22/2492/10139/61516f4fEd9603968/e20b582b638c0eb2.png'])
Z([[7],[3,'btnMainName']])
Z([[2,'||'],[[2,'=='],[[7],[3,'btnMainType']],[1,3]],[[2,'=='],[[7],[3,'btnMainType']],[1,4]]])
Z([3,'onBtnTap'])
Z([3,'btn-share detail-btn-name img-size detail-btn-box flex-column'])
Z([3,'1'])
Z([3,'none'])
Z([3,'share'])
Z([a,z[105][3],[[7],[3,'btnMainName']],[3,'\n                ']])
Z(z[139])
Z([3,'detail-btn-name img-size detail-btn-box flex-column'])
Z(z[141])
Z([a,z[105][3],z[144][2],z[144][3]])
Z([[7],[3,'btnSubName']])
Z([[2,'||'],[[2,'=='],[[7],[3,'btnSubType']],[1,3]],[[2,'=='],[[7],[3,'btnSubType']],[1,4]]])
Z([3,'detail-sub-box'])
Z(z[139])
Z([3,'detail-sub-desc btn-share'])
Z([3,'2'])
Z(z[142])
Z(z[143])
Z([a,[[7],[3,'btnSubName']]])
Z([3,'sub-icon'])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/204530/30/8121/273/614da784E91e38c22/9d5870df782fb697.png'])
Z(z[151])
Z(z[139])
Z([3,'detail-sub-desc'])
Z(z[154])
Z([a,z[157][1]])
Z(z[158])
Z(z[159])
Z([[2,'!='],[[7],[3,'rewardStatus']],[1,0]])
Z(z[71])
Z(z[113])
Z(z[114])
Z(z[115])
Z([a,z[116][1]])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[77])
Z(z[122])
Z([3,'奖品查询中，请稍后'])
Z([3,'onCloseAddress'])
Z([3,'top: 33%'])
Z([[6],[[7],[3,'addressInfo']],[3,'showAddress']])
Z([[7],[3,'activityId']])
Z([[6],[[7],[3,'addressInfo']],[3,'addressFlag']])
Z([[6],[[7],[3,'addressInfo']],[3,'data']])
Z([3,'onAddressSubmit'])
Z([[6],[[7],[3,'addressInfo']],[3,'encryptRewardValue']])
Z([[6],[[7],[3,'liveInfo']],[3,'videoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_15=true;
var x=['./pages/video_channel/index/components/my-reward/my-reward.wxml'];d_[x[0]]={}
d_[x[0]]["couponItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':couponItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_n('text')
_rz(z,fE,'class',4,e,s,gg)
var cF=_oz(z,5,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('text')
_rz(z,hG,'class',6,e,s,gg)
var oH=_oz(z,7,e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
_(oB,xC)
var cI=_n('view')
_rz(z,cI,'class',8,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,9,e,s,gg)){oJ.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',10,e,s,gg)
var aL=_n('text')
_rz(z,aL,'class',11,e,s,gg)
var tM=_oz(z,12,e,s,gg)
_(aL,tM)
_(lK,aL)
_(oJ,lK)
}
var eN=_n('view')
_rz(z,eN,'class',13,e,s,gg)
var oP=_n('text')
_rz(z,oP,'class',14,e,s,gg)
var xQ=_oz(z,15,e,s,gg)
_(oP,xQ)
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,16,e,s,gg)){bO.wxVkey=1
var oR=_n('text')
_rz(z,oR,'class',17,e,s,gg)
var fS=_oz(z,18,e,s,gg)
_(oR,fS)
_(bO,oR)
}
bO.wxXCkey=1
_(cI,eN)
oJ.wxXCkey=1
_(oB,cI)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["productItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':productItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',20,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',21,e,s,gg)
var oD=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('text')
_rz(z,fE,'class',24,e,s,gg)
var cF=_oz(z,25,e,s,gg)
_(fE,cF)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["discountItem"]=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var b=x[0]+':discountItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/video_channel/index/components/my-reward/my-reward.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,27,e,s,gg)){oB.wxVkey=1
var oD=_n('view')
_rz(z,oD,'class',28,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,29,e,s,gg)){fE.wxVkey=1
var cF=_n('text')
_rz(z,cF,'class',30,e,s,gg)
var hG=_oz(z,31,e,s,gg)
_(cF,hG)
_(fE,cF)
}
var oH=_n('text')
_rz(z,oH,'class',32,e,s,gg)
var cI=_oz(z,33,e,s,gg)
_(oH,cI)
_(oD,oH)
var oJ=_n('text')
_rz(z,oJ,'class',34,e,s,gg)
var lK=_oz(z,35,e,s,gg)
_(oJ,lK)
_(oD,oJ)
fE.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,36,e,s,gg)){xC.wxVkey=1
var aL=_n('text')
_rz(z,aL,'class',37,e,s,gg)
var tM=_oz(z,38,e,s,gg)
_(aL,tM)
_(xC,aL)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_15_1()
var fMN=_v()
_(r,fMN)
if(_oz(z,39,e,s,gg)){fMN.wxVkey=1
var cNN=_n('view')
_rz(z,cNN,'class',40,e,s,gg)
var oPN=_mz(z,'view',['bindtap',41,'class',1],[],e,s,gg)
var cQN=_n('text')
_rz(z,cQN,'class',43,e,s,gg)
var oRN=_oz(z,44,e,s,gg)
_(cQN,oRN)
_(oPN,cQN)
_(cNN,oPN)
var lSN=_n('text')
_rz(z,lSN,'class',45,e,s,gg)
var aTN=_oz(z,46,e,s,gg)
_(lSN,aTN)
_(cNN,lSN)
var tUN=_n('view')
_rz(z,tUN,'class',47,e,s,gg)
var eVN=_n('text')
var bWN=_oz(z,48,e,s,gg)
_(eVN,bWN)
_(tUN,eVN)
var oXN=_n('text')
var xYN=_oz(z,49,e,s,gg)
_(oXN,xYN)
_(tUN,oXN)
_(cNN,tUN)
var hON=_v()
_(cNN,hON)
if(_oz(z,50,e,s,gg)){hON.wxVkey=1
var oZN=_n('view')
_rz(z,oZN,'class',51,e,s,gg)
var f1N=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
_(oZN,f1N)
var c2N=_n('text')
_rz(z,c2N,'class',54,e,s,gg)
var h3N=_oz(z,55,e,s,gg)
_(c2N,h3N)
_(oZN,c2N)
_(hON,oZN)
}
else{hON.wxVkey=2
var o4N=_n('view')
_rz(z,o4N,'class',56,e,s,gg)
var c5N=_n('view')
_rz(z,c5N,'class',57,e,s,gg)
var o6N=_v()
_(c5N,o6N)
if(_oz(z,58,e,s,gg)){o6N.wxVkey=1
var l7N=_n('text')
_rz(z,l7N,'class',59,e,s,gg)
var a8N=_oz(z,60,e,s,gg)
_(l7N,a8N)
_(o6N,l7N)
}
var t9N=_n('text')
_rz(z,t9N,'class',61,e,s,gg)
var e0N=_oz(z,62,e,s,gg)
_(t9N,e0N)
_(c5N,t9N)
o6N.wxXCkey=1
_(o4N,c5N)
var bAO=_n('view')
_rz(z,bAO,'class',63,e,s,gg)
var oBO=_n('view')
_rz(z,oBO,'class',64,e,s,gg)
_(bAO,oBO)
var xCO=_n('text')
_rz(z,xCO,'class',65,e,s,gg)
var oDO=_oz(z,66,e,s,gg)
_(xCO,oDO)
_(bAO,xCO)
_(o4N,bAO)
_(hON,o4N)
}
var fEO=_mz(z,'image',['catchtap',67,'class',1,'src',2],[],e,s,gg)
_(cNN,fEO)
hON.wxXCkey=1
_(fMN,cNN)
}
else if(_oz(z,70,e,s,gg)){fMN.wxVkey=2
var cFO=_mz(z,'image',['class',71,'style',1],[],e,s,gg)
_(fMN,cFO)
var hGO=_mz(z,'view',['class',73,'style',1],[],e,s,gg)
var cIO=_n('view')
_rz(z,cIO,'class',75,e,s,gg)
var oJO=_n('text')
_rz(z,oJO,'class',76,e,s,gg)
var lKO=_oz(z,77,e,s,gg)
_(oJO,lKO)
_(cIO,oJO)
var aLO=_n('view')
_rz(z,aLO,'class',78,e,s,gg)
var tMO=_oz(z,79,e,s,gg)
_(aLO,tMO)
var eNO=_n('text')
_rz(z,eNO,'class',80,e,s,gg)
var bOO=_oz(z,81,e,s,gg)
_(eNO,bOO)
_(aLO,eNO)
var oPO=_oz(z,82,e,s,gg)
_(aLO,oPO)
_(cIO,aLO)
_(hGO,cIO)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,83,e,s,gg)){oHO.wxVkey=1
var xQO=_n('view')
_rz(z,xQO,'class',84,e,s,gg)
var oRO=_v()
_(xQO,oRO)
var fSO=function(hUO,cTO,oVO,gg){
var oXO=_n('view')
_rz(z,oXO,'class',88,hUO,cTO,gg)
var lYO=_n('view')
_rz(z,lYO,'class',89,hUO,cTO,gg)
var aZO=_mz(z,'image',['class',90,'src',1],[],hUO,cTO,gg)
_(lYO,aZO)
_(oXO,lYO)
var t1O=_n('view')
_rz(z,t1O,'class',92,hUO,cTO,gg)
var b3O=_n('text')
_rz(z,b3O,'class',93,hUO,cTO,gg)
var o4O=_oz(z,94,hUO,cTO,gg)
_(b3O,o4O)
_(t1O,b3O)
var e2O=_v()
_(t1O,e2O)
if(_oz(z,95,hUO,cTO,gg)){e2O.wxVkey=1
var x5O=_n('text')
_rz(z,x5O,'class',96,hUO,cTO,gg)
var o6O=_oz(z,97,hUO,cTO,gg)
_(x5O,o6O)
_(e2O,x5O)
}
var f7O=_n('text')
_rz(z,f7O,'class',98,hUO,cTO,gg)
var c8O=_oz(z,99,hUO,cTO,gg)
_(f7O,c8O)
_(t1O,f7O)
e2O.wxXCkey=1
_(oXO,t1O)
var h9O=_mz(z,'view',['catchtap',100,'class',1,'data-address',2,'data-type',3,'data-url',4],[],hUO,cTO,gg)
var o0O=_oz(z,105,hUO,cTO,gg)
_(h9O,o0O)
_(oXO,h9O)
_(oVO,oXO)
return oVO
}
oRO.wxXCkey=2
_2z(z,86,fSO,e,s,gg,oRO,'rewardItem','index','index')
_(oHO,xQO)
}
else{oHO.wxVkey=2
var cAP=_n('view')
_rz(z,cAP,'class',106,e,s,gg)
var oBP=_mz(z,'image',['class',107,'src',1],[],e,s,gg)
_(cAP,oBP)
var lCP=_n('text')
_rz(z,lCP,'class',109,e,s,gg)
var aDP=_oz(z,110,e,s,gg)
_(lCP,aDP)
_(cAP,lCP)
_(oHO,cAP)
}
oHO.wxXCkey=1
_(fMN,hGO)
}
else if(_oz(z,111,e,s,gg)){fMN.wxVkey=3
var tEP=_n('image')
_rz(z,tEP,'class',112,e,s,gg)
_(fMN,tEP)
var eFP=_n('view')
_rz(z,eFP,'class',113,e,s,gg)
var fKP=_n('view')
_rz(z,fKP,'class',114,e,s,gg)
var cLP=_n('text')
_rz(z,cLP,'class',115,e,s,gg)
var hMP=_oz(z,116,e,s,gg)
_(cLP,hMP)
_(fKP,cLP)
_(eFP,fKP)
var oNP=_mz(z,'view',['bindtap',117,'class',1],[],e,s,gg)
var cOP=_n('text')
_rz(z,cOP,'class',119,e,s,gg)
var oPP=_oz(z,120,e,s,gg)
_(cOP,oPP)
_(oNP,cOP)
_(eFP,oNP)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,121,e,s,gg)){bGP.wxVkey=1
var lQP=_n('text')
_rz(z,lQP,'class',122,e,s,gg)
var aRP=_oz(z,123,e,s,gg)
_(lQP,aRP)
_(bGP,lQP)
}
else{bGP.wxVkey=2
var tSP=_n('text')
_rz(z,tSP,'class',124,e,s,gg)
var eTP=_oz(z,125,e,s,gg)
_(tSP,eTP)
_(bGP,tSP)
}
var oHP=_v()
_(eFP,oHP)
if(_oz(z,126,e,s,gg)){oHP.wxVkey=1
var bUP=_v()
_(oHP,bUP)
var oVP=_oz(z,128,e,s,gg)
var xWP=_gd(x[0],oVP,e_,d_)
if(xWP){
var oXP=_1z(z,127,e,s,gg) || {}
var cur_globalf=gg.f
bUP.wxXCkey=3
xWP(oXP,oXP,bUP,gg)
gg.f=cur_globalf
}
else _w(oVP,x[0],121,26)
}
else if(_oz(z,129,e,s,gg)){oHP.wxVkey=2
var fYP=_v()
_(oHP,fYP)
var cZP=_oz(z,131,e,s,gg)
var h1P=_gd(x[0],cZP,e_,d_)
if(h1P){
var o2P=_1z(z,130,e,s,gg) || {}
var cur_globalf=gg.f
fYP.wxXCkey=3
h1P(o2P,o2P,fYP,gg)
gg.f=cur_globalf
}
else _w(cZP,x[0],124,26)
}
else if(_oz(z,132,e,s,gg)){oHP.wxVkey=3
var c3P=_v()
_(oHP,c3P)
var o4P=_oz(z,134,e,s,gg)
var l5P=_gd(x[0],o4P,e_,d_)
if(l5P){
var a6P=_1z(z,133,e,s,gg) || {}
var cur_globalf=gg.f
c3P.wxXCkey=3
l5P(a6P,a6P,c3P,gg)
gg.f=cur_globalf
}
else _w(o4P,x[0],127,26)
}
else{oHP.wxVkey=4
var t7P=_mz(z,'image',['class',135,'src',1],[],e,s,gg)
_(oHP,t7P)
}
var xIP=_v()
_(eFP,xIP)
if(_oz(z,137,e,s,gg)){xIP.wxVkey=1
var e8P=_v()
_(xIP,e8P)
if(_oz(z,138,e,s,gg)){e8P.wxVkey=1
var b9P=_mz(z,'button',['bindtap',139,'class',1,'data-type',2,'hoverClass',3,'openType',4],[],e,s,gg)
var o0P=_oz(z,144,e,s,gg)
_(b9P,o0P)
_(e8P,b9P)
}
else{e8P.wxVkey=2
var xAQ=_mz(z,'view',['bindtap',145,'class',1,'data-type',2],[],e,s,gg)
var oBQ=_oz(z,148,e,s,gg)
_(xAQ,oBQ)
_(e8P,xAQ)
}
e8P.wxXCkey=1
}
var oJP=_v()
_(eFP,oJP)
if(_oz(z,149,e,s,gg)){oJP.wxVkey=1
var fCQ=_v()
_(oJP,fCQ)
if(_oz(z,150,e,s,gg)){fCQ.wxVkey=1
var cDQ=_n('view')
_rz(z,cDQ,'class',151,e,s,gg)
var hEQ=_mz(z,'button',['bindtap',152,'class',1,'data-type',2,'hoverClass',3,'openType',4],[],e,s,gg)
var oFQ=_oz(z,157,e,s,gg)
_(hEQ,oFQ)
_(cDQ,hEQ)
var cGQ=_mz(z,'image',['class',158,'src',1],[],e,s,gg)
_(cDQ,cGQ)
_(fCQ,cDQ)
}
else{fCQ.wxVkey=2
var oHQ=_n('view')
_rz(z,oHQ,'class',160,e,s,gg)
var lIQ=_mz(z,'text',['bindtap',161,'class',1,'data-type',2],[],e,s,gg)
var aJQ=_oz(z,164,e,s,gg)
_(lIQ,aJQ)
_(oHQ,lIQ)
var tKQ=_mz(z,'image',['class',165,'src',1],[],e,s,gg)
_(oHQ,tKQ)
_(fCQ,oHQ)
}
fCQ.wxXCkey=1
}
bGP.wxXCkey=1
oHP.wxXCkey=1
xIP.wxXCkey=1
oJP.wxXCkey=1
_(fMN,eFP)
}
else if(_oz(z,167,e,s,gg)){fMN.wxVkey=4
var eLQ=_n('image')
_rz(z,eLQ,'class',168,e,s,gg)
_(fMN,eLQ)
var bMQ=_n('view')
_rz(z,bMQ,'class',169,e,s,gg)
var oNQ=_n('view')
_rz(z,oNQ,'class',170,e,s,gg)
var xOQ=_n('text')
_rz(z,xOQ,'class',171,e,s,gg)
var oPQ=_oz(z,172,e,s,gg)
_(xOQ,oPQ)
_(oNQ,xOQ)
_(bMQ,oNQ)
var fQQ=_mz(z,'view',['bindtap',173,'class',1],[],e,s,gg)
var cRQ=_n('text')
_rz(z,cRQ,'class',175,e,s,gg)
var hSQ=_oz(z,176,e,s,gg)
_(cRQ,hSQ)
_(fQQ,cRQ)
_(bMQ,fQQ)
var oTQ=_n('text')
_rz(z,oTQ,'class',177,e,s,gg)
var cUQ=_oz(z,178,e,s,gg)
_(oTQ,cUQ)
_(bMQ,oTQ)
_(fMN,bMQ)
}
var oVQ=_mz(z,'popup',['bindclose',179,'contentStyle',1,'show',2],[],e,s,gg)
var lWQ=_mz(z,'add-address',['activityId',182,'addressFlag',1,'addressInfo',2,'bindaddstatus',3,'encryptValue',4,'videoId',5],[],e,s,gg)
_(oVQ,lWQ)
_(r,oVQ)
fMN.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxml'] = [$gwx11_XC_15, './pages/video_channel/index/components/my-reward/my-reward.wxml'];else __wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxml'] = $gwx11_XC_15( './pages/video_channel/index/components/my-reward/my-reward.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/my-reward/my-reward.wxss'] = setCssToHead([".",[1],"flex-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"img-size{background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"text-ellipsis{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}\n.",[1],"live-font{line-height:",[0,32],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"rewardStatus3{border-radius:",[0,86],"}\n.",[1],"rewardStatus1{border-radius:",[0,86]," 0 0 ",[0,86],"}\n.",[1],"rule-box{z-index:10;position:fixed;top:",[0,2],";right:0;background:#2b00c2;width:",[0,132],";height:",[0,44],"}\n.",[1],"rule-box .",[1],"rule-text3{margin:",[0,2],"}\n.",[1],"rule-box .",[1],"rule-text1{margin-left:",[0,18],"}\n.",[1],"rule-box .",[1],"rule-text{font-size:",[0,24],";font-family:PingFangSC;font-weight:600;text-align:center;color:#fff}\n.",[1],"open-package-mask{position:relative;width:",[0,660],";height:",[0,860],";min-height:",[0,860],";background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/174309/4/25992/72185/614d71e5E6a4de473/abfa0dafd43db0a3.png)}\n.",[1],"open-package-mask .",[1],"live-name{position:absolute;top:",[0,212],";left:",[0,246],";width:",[0,182],"}\n.",[1],"open-package-mask .",[1],"open-tips-box{width:308px;font-size:",[0,44],";height:",[0,108],";margin:",[0,264]," auto ",[0,12],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"reward-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;margin:",[0,24]," auto ",[0,32],"}\n.",[1],"reward-box .",[1],"discount-box{-webkit-line-clamp:2;background-image:linear-gradient(180deg,#fffef9,#ffde84);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-family:JDZhengHT;font-weight:700}\n.",[1],"reward-box .",[1],"discount-box .",[1],"discount-unit{font-size:",[0,72],"}\n.",[1],"reward-box .",[1],"discount-box .",[1],"discount-amount{font-size:",[0,100],"}\n.",[1],"reward-box .",[1],"discount-desc{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:flex-start;align-items:flex-start;-webkit-justify-content:center;justify-content:center;margin-left:",[0,6],"}\n.",[1],"reward-box .",[1],"discount-desc .",[1],"hot-tag{width:",[0,86],";height:",[0,72],"}\n.",[1],"reward-box .",[1],"discount-desc .",[1],"discount-type{font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#fff;padding-bottom:",[0,16],"}\n.",[1],"product{height:",[0,258],";width:",[0,208],";min-width:",[0,208],";position:relative;-webkit-align-items:center;align-items:center;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img14.360buyimg.com/imagetools/jfs/t1/110215/13/17856/5514/614d6bd0Ed46c3a51/3b8626be8ba8278e.png)}\n.",[1],"product .",[1],"product-name{width:",[0,168],";line-height:",[0,28],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#1a1a1a;text-align:center;white-space:nowrap;text-overflow:ellipsis;overflow:hidden;position:absolute;bottom:",[0,18],";left:auto}\n.",[1],"product .",[1],"product-image{position:absolute;top:",[0,38],";left:",[0,30],";width:",[0,150],";height:",[0,150],"}\n.",[1],"not-have-reward{width:",[0,190],";height:",[0,176],";min-height:",[0,176],";margin:",[0,38]," auto}\n.",[1],"upload-btn{margin-bottom:",[0,16],";width:",[0,470],";height:",[0,84],";min-height:",[0,84],";-webkit-animation:upload-scala 1s infinite;animation:upload-scala 1s infinite}\n.",[1],"detail-head-img{width:",[0,542],";height:",[0,218],";min-height:",[0,218],";background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/89225/20/17014/19453/614d9920E0e1329bd/8bde9e2e835ec082.png)}\n.",[1],"detail-panel{position:relative;width:",[0,542],";height:",[0,598],";background:linear-gradient(180deg,rgba(255,252,244,.3) 50%,rgba(255,236,180,.3)),linear-gradient(#fff,#fff);border:",[0,4]," solid #e46df2;border-radius:",[0,16],";margin-top:",[0,-12],"}\n.",[1],"detail-panel .",[1],"panel-title-box{position:absolute;top:",[0,-2],";left:",[0,140],";height:",[0,66],";min-height:",[0,66],";width:",[0,264],";background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/110297/23/19460/1863/614d990aE3f1d54b9/538c0bd2731db3aa.png)}\n.",[1],"detail-panel .",[1],"panel-title-box .",[1],"panel-live-name{width:",[0,182],";margin-left:",[0,2],"}\n.",[1],"detail-panel .",[1],"panel-my-reward{position:absolute;top:",[0,40],";right:0;width:",[0,124],";height:",[0,44],";background:linear-gradient(90deg,#ff5e9a,#e765e2);border-radius:",[0,86]," 0 0 ",[0,86],"}\n.",[1],"detail-panel .",[1],"panel-my-reward .",[1],"my-reward-text{margin:",[0,10]," auto auto ",[0,18],";line-height:",[0,24],";font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"detail-panel .",[1],"panel-tips{margin-top:",[0,72],";line-height:",[0,44],";font-size:",[0,44],";font-family:PingFangSC;font-weight:600;color:#262626}\n.",[1],"detail-panel .",[1],"detail-discount-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:baseline;align-items:baseline}\n.",[1],"detail-panel .",[1],"detail-discount-box .",[1],"discount-font{font-size:",[0,80],";font-family:JDZhengHT;font-weight:700;color:#ff0632}\n.",[1],"detail-panel .",[1],"detail-discount-box .",[1],"detail-discount-unit{font-size:",[0,80],"}\n.",[1],"detail-panel .",[1],"detail-discount-box .",[1],"detail-discount-amount{font-size:",[0,140],"}\n.",[1],"detail-panel .",[1],"detail-discount-box .",[1],"detail-discount-type{margin-left:",[0,4],";line-height:",[0,42],";font-size:",[0,30],";font-family:PingFangSC;font-weight:600;color:grey}\n.",[1],"detail-panel .",[1],"valid-time{margin:",[0,2]," auto ",[0,48],";line-height:",[0,22],";font-size:",[0,22],";font-family:PingFangSC;font-weight:500;color:#8c8c8c}\n.",[1],"detail-panel .",[1],"detail-btn-box{width:",[0,470],";height:",[0,90],";min-height:",[0,90],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/197680/17/9853/8859/614d990aE654eaa49/ccc3369fcb335ab1.png)}\n.",[1],"detail-panel .",[1],"detail-btn-name{line-height:",[0,36],";font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2);margin:0 auto ",[0,12],"}\n.",[1],"detail-panel .",[1],"btn-share{text-shadow:none;box-shadow:none;outline:none;border-radius:",[0,48],";background-color:transparent;border:0;-webkit-tap-highlight-color:rgba(0,0,0,0);-webkit-tap-highlight-color:transparent}\n.",[1],"detail-panel .",[1],"btn-share:hover{border:none}\n.",[1],"detail-panel .",[1],"btn-share:focus{outline:none}\n.",[1],"detail-panel .",[1],"btn-share:after{display:none}\n.",[1],"detail-panel .",[1],"detail-sub-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;margin:",[0,32]," auto ",[0,46],"}\n.",[1],"detail-panel .",[1],"detail-sub-box .",[1],"detail-sub-desc{text-align:center;line-height:",[0,22],";font-size:",[0,22],";font-family:PingFangSC;font-weight:500;color:#1a1a1a}\n.",[1],"detail-panel .",[1],"detail-sub-box .",[1],"sub-icon{width:",[0,12],";height:",[0,20],"}\n.",[1],"coupon-wrap{display:-webkit-flex;display:flex;position:relative;height:",[0,168],";margin:",[0,36]," auto ",[0,48],";-webkit-filter:drop-shadow(",[0,2]," ",[0,2]," ",[0,3]," #ccc);filter:drop-shadow(",[0,2]," ",[0,2]," ",[0,3]," #ccc)}\n.",[1],"coupon-wrap .",[1],"coupon-left{background:linear-gradient(90deg,#ffcb48,#ffbc30);background:radial-gradient(circle at top right,transparent ",[0,12],",#ffbc30 0) 100% 0,radial-gradient(circle at bottom right,transparent ",[0,12],",#ffbc30 0) 100% 100%;background-size:100% 60%;background-repeat:no-repeat;width:",[0,200],";border-radius:",[0,20]," 0 0 ",[0,20],"}\n.",[1],"coupon-wrap .",[1],"coupon-left .",[1],"coupon-discount-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:baseline;align-items:baseline;font-family:JDZhengHT;font-weight:400;color:#fff}\n.",[1],"coupon-wrap .",[1],"coupon-left .",[1],"coupon-discount-box .",[1],"coupon-symbol{font-size:",[0,36],"}\n.",[1],"coupon-wrap .",[1],"coupon-left .",[1],"coupon-discount-box .",[1],"big-symbol{font-size:",[0,24],"}\n.",[1],"coupon-wrap .",[1],"coupon-left .",[1],"coupon-discount-box .",[1],"coupon-discount{font-size:",[0,80],"}\n.",[1],"coupon-wrap .",[1],"coupon-left .",[1],"coupon-discount-box .",[1],"big-discount{font-size:",[0,40],"}\n.",[1],"coupon-wrap .",[1],"coupon-right{position:relative;background:linear-gradient(90deg,#ffbc30,#ffaf08);background:radial-gradient(circle at top left,transparent ",[0,12],",#ffbc30 0) 0 0,radial-gradient(circle at bottom left,transparent ",[0,12],",#ffbc30 0) 0 100%;background-size:100% 60%;background-repeat:no-repeat;width:",[0,328],";border-radius:0 ",[0,20]," ",[0,20]," 0}\n.",[1],"coupon-wrap .",[1],"coupon-right .",[1],"coupon-tag-box{position:absolute;top:0;right:0;height:",[0,38],";background:linear-gradient(90deg,#ffe197,#f8c164);border-radius:0 ",[0,20]," 0 ",[0,20],"}\n.",[1],"coupon-wrap .",[1],"coupon-right .",[1],"coupon-tag-box .",[1],"coupon-tag{width:",[0,200],";margin:",[0,10]," ",[0,12],";line-height:",[0,20],";font-size:",[0,20],";font-family:JDZhengHT;font-weight:400;color:#966438}\n.",[1],"coupon-wrap .",[1],"coupon-right .",[1],"coupon-content{margin:",[0,48]," auto auto ",[0,16],";-webkit-align-items:flex-start;align-items:flex-start;font-family:PingFangSC;color:#fff}\n.",[1],"coupon-wrap .",[1],"coupon-right .",[1],"coupon-content .",[1],"coupon-qoate{width:",[0,300],";line-height:",[0,36],";font-size:",[0,36],";font-weight:700}\n.",[1],"coupon-wrap .",[1],"coupon-right .",[1],"coupon-content .",[1],"coupon-valid-time{margin-top:",[0,16],";line-height:",[0,20],";font-size:",[0,20],";font-weight:400}\n.",[1],"reward-product-warp{margin:",[0,24]," auto}\n.",[1],"reward-product-warp .",[1],"produt-image-box{width:",[0,180],";height:",[0,180],"}\n.",[1],"reward-product-warp .",[1],"produt-image-box .",[1],"reward-product-image{width:100%;height:100%}\n.",[1],"reward-product-warp .",[1],"reward-product-name{line-height:",[0,24],";font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#262626}\n.",[1],"list-title-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;width:100%}\n.",[1],"list-title-box .",[1],"list-title-label{line-height:",[0,44],";font-size:",[0,44],";font-family:PingFangSC;font-weight:500;color:#262626;margin:",[0,48]," auto ",[0,48]," ",[0,36],"}\n.",[1],"list-title-box .",[1],"list-count-box{line-height:",[0,30],";font-size:",[0,30],";font-family:PingFang-SC;font-weight:700;margin:auto ",[0,36]," auto auto;color:grey}\n.",[1],"list-title-box .",[1],"list-count-box .",[1],"list-count-number{color:#ff0632}\n.",[1],"list-detail{overflow:hidden;width:",[0,618],"!important;height:",[0,798],"!important}\n.",[1],"list-scroll{overflow-x:hidden;overflow-y:scroll}\n.",[1],"list-item-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;margin-top:",[0,6],";margin-bottom:",[0,10],";width:",[0,546],";height:",[0,150],";min-height:",[0,150],";background:linear-gradient(0,rgba(255,248,233,.5),rgba(255,236,180,.6));border-radius:",[0,10],"}\n.",[1],"list-item-box .",[1],"item-icon-box{width:",[0,102],";height:",[0,102],";margin-left:",[0,24],"}\n.",[1],"list-item-box .",[1],"list-item-icon{width:",[0,102],";height:",[0,102],"}\n.",[1],"list-item-box .",[1],"list-item-content{margin:",[0,12]," ",[0,24]," ",[0,24],";-webkit-align-items:flex-start;align-items:flex-start;font-family:PingFangSC;font-weight:600;color:#8c8c8c}\n.",[1],"list-item-box .",[1],"list-item-content .",[1],"list-item-title{width:",[0,246],";line-height:",[0,28],";font-size:",[0,28],";color:#333}\n.",[1],"list-item-box .",[1],"list-item-content .",[1],"list-item-desc{margin-top:",[0,12],";line-height:",[0,24],";font-size:",[0,24],";width:",[0,246],"}\n.",[1],"list-item-box .",[1],"list-item-content .",[1],"list-item-time{margin-top:",[0,12],";line-height:",[0,20],";font-size:",[0,20],";width:",[0,246],"}\n.",[1],"list-item-box .",[1],"list-item-btn-box{width:",[0,130],";min-width:",[0,130],";height:",[0,54],";margin-top:",[0,24],";margin-right:",[0,24],";min-height:",[0,54],";background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/210733/19/2261/3099/61504717Ec8ac3369/ce3cc8bc38e4073e.png);line-height:",[0,24],";font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n.",[1],"list-empty-box{margin:",[0,128]," auto ",[0,316],"}\n.",[1],"list-empty-box .",[1],"list-empty-img{width:",[0,200],";height:",[0,192],";margin-bottom:",[0,48],"}\n.",[1],"list-empty-box .",[1],"list-empty-label{line-height:",[0,28],";font-size:",[0,28],";font-family:PingFangSC;font-weight:400;color:grey}\n@-webkit-keyframes upload-scala{0%{-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(1.1);transform:scale(1.1)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes upload-scala{0%{-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(1.1);transform:scale(1.1)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}",],undefined,{path:"./pages/video_channel/index/components/my-reward/my-reward.wxss"});
}$gwx11_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_16 || [];
function gz$gwx11_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([[2,'?:'],[[7],[3,'isLiveCover']],[1,'live-cover-container'],[1,'small-video-container']])
Z([[7],[3,'smallVideoInfo']])
Z([[2,'||'],[[7],[3,'dongGuideDialogShow']],[[2,'!'],[[7],[3,'canShowChanelVideo']]]])
Z([3,'small-video-img'])
Z([[2,'||'],[[6],[[7],[3,'smallVideoInfo']],[3,'image']],[1,'https://m.360buyimg.com/babel/jfs/t1/198069/12/14320/188648/617260d2E037ce948/348f2b41417a506a.png']])
Z([[7],[3,'canShowChanelVideo']])
Z([1,false])
Z(z[4])
Z([[6],[[7],[3,'smallVideoInfo']],[3,'feedId']])
Z([[6],[[7],[3,'smallVideoInfo']],[3,'videoId']])
Z([[7],[3,'dongGuideDialogShow']])
Z(z[7])
Z(z[7])
Z([3,'fill'])
Z(z[3])
Z([3,'video-icon'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/205763/22/11384/687/616921b0Efa32627b/f5c519980f36491a.png'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLiveCover']]],[[2,'==='],[[6],[[7],[3,'smallVideoInfo']],[3,'type']],[1,1]]])
Z([3,'video-tag'])
Z([3,'直播预告'])
Z([3,'small-video-footer is-notice'])
Z([a,[3,'small-video-desc '],[[2,'?:'],[[7],[3,'isLiveCover']],[1,'ellipse'],[1,'']]])
Z([a,[3,'\n            '],[[2,'||'],[[6],[[7],[3,'smallVideoInfo']],[3,'title']],[1,'京东好物疯抢中']],[3,'\n        ']])
Z([3,'anchor-wrap'])
Z([3,'anchor-head'])
Z([[2,'||'],[[6],[[7],[3,'smallVideoInfo']],[3,'headUrl']],[1,'https://m.360buyimg.com/babel/jfs/t1/190180/10/4041/15297/60a62a85E25fbac0c/825cf384f061c23e.png']])
Z([3,'anchor-name ellipse'])
Z([a,[[2,'||'],[[6],[[7],[3,'smallVideoInfo']],[3,'nickname']],[1,'京东达人']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_16=true;
var x=['./pages/video_channel/index/components/small-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_16_1()
var tYQ=_mz(z,'view',['bindtap',0,'class',1,'data-smallvideoinfo',1],[],e,s,gg)
var eZQ=_v()
_(tYQ,eZQ)
if(_oz(z,3,e,s,gg)){eZQ.wxVkey=1
var o4Q=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(eZQ,o4Q)
}
var b1Q=_v()
_(tYQ,b1Q)
if(_oz(z,6,e,s,gg)){b1Q.wxVkey=1
var f5Q=_mz(z,'channel-video',['autoplay',7,'class',1,'feedId',2,'finderUserName',3,'hidden',4,'loop',5,'muted',6,'objectFit',7],[],e,s,gg)
_(b1Q,f5Q)
}
var o2Q=_v()
_(tYQ,o2Q)
if(_oz(z,15,e,s,gg)){o2Q.wxVkey=1
var c6Q=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
_(o2Q,c6Q)
}
var x3Q=_v()
_(tYQ,x3Q)
if(_oz(z,18,e,s,gg)){x3Q.wxVkey=1
var h7Q=_n('view')
_rz(z,h7Q,'class',19,e,s,gg)
var o8Q=_oz(z,20,e,s,gg)
_(h7Q,o8Q)
_(x3Q,h7Q)
}
var c9Q=_n('view')
_rz(z,c9Q,'class',21,e,s,gg)
var o0Q=_n('view')
_rz(z,o0Q,'class',22,e,s,gg)
var lAR=_oz(z,23,e,s,gg)
_(o0Q,lAR)
_(c9Q,o0Q)
var aBR=_n('view')
_rz(z,aBR,'class',24,e,s,gg)
var tCR=_mz(z,'image',['class',25,'src',1],[],e,s,gg)
_(aBR,tCR)
var eDR=_n('view')
_rz(z,eDR,'class',27,e,s,gg)
var bER=_oz(z,28,e,s,gg)
_(eDR,bER)
_(aBR,eDR)
_(c9Q,aBR)
_(tYQ,c9Q)
eZQ.wxXCkey=1
b1Q.wxXCkey=1
o2Q.wxXCkey=1
x3Q.wxXCkey=1
_(r,tYQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/small-video/index.wxml'] = [$gwx11_XC_16, './pages/video_channel/index/components/small-video/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/small-video/index.wxml'] = $gwx11_XC_16( './pages/video_channel/index/components/small-video/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/small-video/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"chan-video{width:",[0,350],"}\n.",[1],"small-video-container{position:relative;box-sizing:border-box;width:",[0,345],";margin-right:",[0,20],";margin-bottom:",[0,20],";border-radius:",[0,16],";overflow:hidden;background:#fff}\n.",[1],"small-video-container .",[1],"small-video-img{width:100%;height:",[0,357],"}\n.",[1],"small-video-container .",[1],"video-icon{position:absolute;top:",[0,16],";left:",[0,16],";width:",[0,36],";height:",[0,36],"}\n.",[1],"small-video-container .",[1],"video-tag{position:absolute;top:",[0,321],";left:0;width:",[0,104],";height:",[0,36],";text-align:center;line-height:",[0,36],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/197144/34/13409/911/61691f99E260a2c40/ca0951c56d06a2d7.png);background-size:100% 100%;background-repeat:no-repeat;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff}\n.",[1],"small-video-container .",[1],"small-video-footer{padding:",[0,5]," ",[0,20]," ",[0,20],";background:#fff;width:100%;height:",[0,152],";box-sizing:border-box}\n.",[1],"small-video-container .",[1],"small-video-footer .",[1],"small-video-desc{line-height:",[0,42],";height:",[0,84],";font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#333;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-flex-direction:row;flex-direction:row;-o-text-overflow:ellipsis;text-overflow:ellipsis;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;word-break:break-all}\n.",[1],"small-video-container .",[1],"small-video-footer .",[1],"anchor-wrap{margin-top:",[0,11],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#777}\n.",[1],"small-video-container .",[1],"small-video-footer .",[1],"anchor-name{width:",[0,267],"}\n.",[1],"small-video-container .",[1],"small-video-footer .",[1],"anchor-head{width:",[0,36],";height:",[0,36],";border-radius:",[0,36],";margin-right:",[0,10],"}\n.",[1],"small-video-container .",[1],"is-notice{background:url(https://img13.360buyimg.com/imagetools/jfs/t1/204350/9/11557/3872/6169293cE94502f07/71165af4f994ef1b.png);background-size:100% 100%}\n.",[1],"live-cover-container{position:relative;width:",[0,345],";margin-right:",[0,20],";margin-bottom:",[0,20],";border-radius:",[0,16],";overflow:hidden;background:#fff;padding:",[0,10],";box-sizing:border-box}\n.",[1],"live-cover-container .",[1],"video-tag{position:absolute;top:",[0,311],";left:",[0,10],";width:",[0,104],";height:",[0,36],";text-align:center;line-height:",[0,36],";background:url(https://img11.360buyimg.com/imagetools/jfs/t1/197144/34/13409/911/61691f99E260a2c40/ca0951c56d06a2d7.png);background-size:100% 100%;background-repeat:no-repeat;font-size:",[0,20],";font-family:PingFangSC;font-weight:500;color:#fff}\n.",[1],"live-cover-container .",[1],"video-icon{position:absolute;top:",[0,26],";left:",[0,26],";width:",[0,36],";height:",[0,36],"}\n.",[1],"live-cover-container .",[1],"small-video-img{width:",[0,325],";height:",[0,337],";border-radius:",[0,16],"}\n.",[1],"live-cover-container .",[1],"small-video-footer{box-sizing:border-box;padding:",[0,0]," ",[0,20]," ",[0,15],"}\n.",[1],"live-cover-container .",[1],"small-video-desc{line-height:",[0,28],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#333}\n.",[1],"live-cover-container .",[1],"anchor-head{width:",[0,36],";height:",[0,36],";border-radius:",[0,36],";margin-right:",[0,10],"}\n.",[1],"live-cover-container .",[1],"anchor-name{width:",[0,267],";font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#777}\n.",[1],"live-cover-container .",[1],"anchor-wrap{margin-top:",[0,26],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#777}\n.",[1],"live-cover-container .",[1],"is-notice{margin:0 ",[0,-10]," ",[0,-10],";background:url(https://img13.360buyimg.com/imagetools/jfs/t1/204350/9/11557/3872/6169293cE94502f07/71165af4f994ef1b.png);background-size:100% 100%}\n",],undefined,{path:"./pages/video_channel/index/components/small-video/index.wxss"});
}$gwx11_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_17 || [];
function gz$gwx11_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'upload-img-box flex-column'])
Z([3,'img-example'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/91810/29/18322/46457/614c18b6Eeff8bc8f/966034e1980bbcf3.png'])
Z([3,'img-arrow'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/205904/1/7746/1040/614c186fE86def1a4/b90e47897dbdc57d.png'])
Z([3,'upload-btn-box flex-column'])
Z([3,'onClose'])
Z([3,'btn-box-close'])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/197197/16/9508/1119/614c186fEa97b2a27/320b9f30c640c7ad.png'])
Z([3,'btn-box-title'])
Z([3,'选择关注视频号的截图并上传'])
Z([3,'onUploadImgXcx'])
Z([3,'flex-column'])
Z([3,'btn-box-photo'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/94937/21/19632/6569/614c186fE71701ede/17e7b285b165ccfe.png'])
Z([3,'btn-photo-tips'])
Z([3,'进入相册选择'])
Z(z[6])
Z([3,'upload-btn flex-column'])
Z([3,'upload-btn-name'])
Z([3,'取消'])
Z([[7],[3,'showLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_17=true;
var x=['./pages/video_channel/index/components/upload-img/upload-img.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_17_1()
var xGR=_n('view')
_rz(z,xGR,'class',0,e,s,gg)
var oHR=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(xGR,oHR)
var fIR=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(xGR,fIR)
var cJR=_n('view')
_rz(z,cJR,'class',5,e,s,gg)
var hKR=_mz(z,'image',['catchtap',6,'class',1,'src',2],[],e,s,gg)
_(cJR,hKR)
var oLR=_n('text')
_rz(z,oLR,'class',9,e,s,gg)
var cMR=_oz(z,10,e,s,gg)
_(oLR,cMR)
_(cJR,oLR)
var oNR=_mz(z,'view',['catchtap',11,'class',1],[],e,s,gg)
var lOR=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oNR,lOR)
var aPR=_n('text')
_rz(z,aPR,'class',15,e,s,gg)
var tQR=_oz(z,16,e,s,gg)
_(aPR,tQR)
_(oNR,aPR)
_(cJR,oNR)
var eRR=_mz(z,'view',['catchtap',17,'class',1],[],e,s,gg)
var bSR=_n('text')
_rz(z,bSR,'class',19,e,s,gg)
var oTR=_oz(z,20,e,s,gg)
_(bSR,oTR)
_(eRR,bSR)
_(cJR,eRR)
_(xGR,cJR)
_(r,xGR)
var xUR=_n('live-loading')
_rz(z,xUR,'show',21,e,s,gg)
_(r,xUR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxml'] = [$gwx11_XC_17, './pages/video_channel/index/components/upload-img/upload-img.wxml'];else __wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxml'] = $gwx11_XC_17( './pages/video_channel/index/components/upload-img/upload-img.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/upload-img/upload-img.wxss'] = setCssToHead([".",[1],"flex-column{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"upload-img-box .",[1],"img-example{margin-top:",[0,144],";height:",[0,616],";width:",[0,400],"}\n.",[1],"upload-img-box .",[1],"img-arrow{width:",[0,30],";height:",[0,54],";margin:",[0,48]," auto}\n.",[1],"upload-img-box .",[1],"upload-btn-box{position:relative;width:100%;min-width:",[0,750],";height:",[0,540],";background:#fff;border-radius:",[0,24],"}\n.",[1],"upload-img-box .",[1],"upload-btn-box .",[1],"btn-box-close{width:",[0,42],";height:",[0,42],";position:absolute;right:",[0,24],";top:",[0,24],"}\n.",[1],"upload-img-box .",[1],"upload-btn-box .",[1],"btn-box-title{margin-top:",[0,60],";line-height:",[0,36],";font-size:",[0,36],";font-family:PingFang-SC;font-weight:700;color:#1a1a1a}\n.",[1],"upload-img-box .",[1],"upload-btn-box .",[1],"btn-box-photo{margin-top:",[0,48],";width:",[0,160],";height:",[0,160],"}\n.",[1],"upload-img-box .",[1],"upload-btn-box .",[1],"btn-photo-tips{margin:",[0,24]," auto ",[0,48],";line-height:",[0,26],";font-size:",[0,26],";font-family:PingFangSC;font-weight:400;color:grey}\n.",[1],"upload-img-box .",[1],"upload-btn-box .",[1],"upload-btn{height:",[0,90],";width:",[0,602],";background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/197505/1/9618/10747/614c186fE05523284/fd75b80778d73294.png)}\n.",[1],"upload-img-box .",[1],"upload-btn-box .",[1],"upload-btn .",[1],"upload-btn-name{line-height:",[0,36],";font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n",],undefined,{path:"./pages/video_channel/index/components/upload-img/upload-img.wxss"});
}$gwx11_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_18 || [];
function gz$gwx11_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([3,'group-container'])
Z([[7],[3,'groupInfo']])
Z([3,'group-img-wrap'])
Z([3,'group-img'])
Z([[2,'||'],[[6],[[7],[3,'groupInfo']],[3,'pictureUrl']],[[7],[3,'groupDefaultIcon']]])
Z([3,'group-name ellipse'])
Z([a,[[6],[[7],[3,'groupInfo']],[3,'nickname']]])
Z([3,'group-desc ellipse'])
Z([a,[[6],[[7],[3,'groupInfo']],[3,'desc']]])
Z([[6],[[7],[3,'groupInfo']],[3,'qrcode']])
Z([3,'primary-btn ellipse'])
Z([a,[3,'\n        '],[[2,'||'],[[6],[[7],[3,'groupInfo']],[3,'benefit']],[1,'进群享福利']],[3,'\n    ']])
Z([[2,'!'],[[6],[[7],[3,'groupInfo']],[3,'qrcode']]])
Z([3,'primary-btn'])
Z([3,'disabled-btn'])
Z([3,'暂无微信群'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_18=true;
var x=['./pages/video_channel/index/components/video-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_18_1()
var fWR=_mz(z,'view',['bindtap',0,'class',1,'data-groupinfo',1],[],e,s,gg)
var oZR=_n('view')
_rz(z,oZR,'class',3,e,s,gg)
var c1R=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oZR,c1R)
_(fWR,oZR)
var o2R=_n('view')
_rz(z,o2R,'class',6,e,s,gg)
var l3R=_oz(z,7,e,s,gg)
_(o2R,l3R)
_(fWR,o2R)
var a4R=_n('view')
_rz(z,a4R,'class',8,e,s,gg)
var t5R=_oz(z,9,e,s,gg)
_(a4R,t5R)
_(fWR,a4R)
var cXR=_v()
_(fWR,cXR)
if(_oz(z,10,e,s,gg)){cXR.wxVkey=1
var e6R=_n('view')
_rz(z,e6R,'class',11,e,s,gg)
var b7R=_oz(z,12,e,s,gg)
_(e6R,b7R)
_(cXR,e6R)
}
var hYR=_v()
_(fWR,hYR)
if(_oz(z,13,e,s,gg)){hYR.wxVkey=1
var o8R=_n('view')
_rz(z,o8R,'class',14,e,s,gg)
var x9R=_n('view')
_rz(z,x9R,'class',15,e,s,gg)
var o0R=_oz(z,16,e,s,gg)
_(x9R,o0R)
_(o8R,x9R)
_(hYR,o8R)
}
cXR.wxXCkey=1
hYR.wxXCkey=1
_(r,fWR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/components/video-group/index.wxml'] = [$gwx11_XC_18, './pages/video_channel/index/components/video-group/index.wxml'];else __wxAppCode__['pages/video_channel/index/components/video-group/index.wxml'] = $gwx11_XC_18( './pages/video_channel/index/components/video-group/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/components/video-group/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"group-container{position:relative;box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column;width:",[0,216],";height:",[0,243],";margin-right:",[0,16],";background:url(https://img10.360buyimg.com/imagetools/jfs/t1/142681/5/21309/9424/614af2d0E9b4bff3c/3b9982aa89a94de3.png);background-size:100% 100%;background-repeat:no-repeat;border-radius:",[0,16],"}\n.",[1],"group-container,.",[1],"group-container .",[1],"group-img-wrap{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"group-container .",[1],"group-img-wrap{position:absolute;top:",[0,-49],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);background:#fff;width:",[0,102],";height:",[0,102],";border-radius:",[0,102],";-webkit-justify-content:center;justify-content:center}\n.",[1],"group-container .",[1],"group-img{width:",[0,98],";height:",[0,98],";border-radius:",[0,98],"}\n.",[1],"group-container .",[1],"group-name{margin:",[0,78]," auto 0;font-size:",[0,24],";font-weight:400;color:#000}\n.",[1],"group-container .",[1],"group-desc,.",[1],"group-container .",[1],"group-name{width:90%;text-align:center;line-height:1;font-family:PingFangSC}\n.",[1],"group-container .",[1],"group-desc{margin:",[0,10]," auto 0;font-size:",[0,20],";height:",[0,20],";font-weight:500;color:#e37017}\n.",[1],"group-container .",[1],"primary-btn{margin-top:",[0,22],";width:",[0,146],";height:",[0,40],";line-height:",[0,40],";text-align:center;color:#fff9e6;background:linear-gradient(180deg,#ff4816,#f50072);box-shadow:0 4px 16px 0 rgba(250,167,155,.6),inset 0 -1px 6px 0 hsla(0,0%,100%,.6)}\n.",[1],"group-container .",[1],"disabled-btn,.",[1],"group-container .",[1],"primary-btn{font-size:",[0,22],";font-family:PingFangSC;font-weight:600;border-radius:",[0,20],"}\n.",[1],"group-container .",[1],"disabled-btn{width:100%;height:100%;background:radial-gradient(circle at 50% 100%,rgba(255,222,124,.35) 0,rgba(255,235,172,.5) 100%);box-shadow:inset 0 1px 4px 0 rgba(255,248,235,.6);opacity:1}\n",],undefined,{path:"./pages/video_channel/index/components/video-group/index.wxss"});
}$gwx11_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_19 || [];
function gz$gwx11_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px; background-image: url('],[[2,'?:'],[[2,'&&'],[[7],[3,'skinConfig']],[[6],[[7],[3,'skinConfig']],[3,'headImg']]],[[6],[[7],[3,'skinConfig']],[3,'headImg']],[1,'https://img14.360buyimg.com/imagetools/jfs/t1/208406/21/790/76809/61430bc6E216a0f9a/82dd19688e6d8ca7.png']],[3,')']])
Z([3,'nav-back-btn'])
Z([[7],[3,'customNavbarData']])
Z([3,'page-header'])
Z([a,[3,'height: '],[[7],[3,'headHeight']],[3,'px;']])
Z([[2,'&&'],[[6],[[7],[3,'skinConfig']],[3,'hbSwitch']],[[6],[[7],[3,'interactTaskInfo']],[3,'visible']]])
Z([3,'onClickInteractTaskIn'])
Z([3,'interact-task-in'])
Z([3,''])
Z(z[9])
Z([3,'img'])
Z([3,'false'])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/201002/13/11713/14460/6168ec52Ea87175bd/13292f5e6ee6f290.png'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'interactTaskInfo']],[3,'title']]])
Z([3,'title-img'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'skinConfig']],[[6],[[7],[3,'skinConfig']],[3,'mainTitle']]],[[6],[[7],[3,'skinConfig']],[3,'mainTitle']],[1,'https://img10.360buyimg.com/imagetools/jfs/t1/208488/16/941/29327/6144696eE2ebb757e/4aed27bd9a6b0bf6.png']])
Z([3,'page-content'])
Z([3,'recommend-wrap'])
Z([3,'recommend-item'])
Z([3,'recommend-img'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/206719/4/1000/1672/61430bccEc1f5b875/78ca4b117a4df2b3.png'])
Z([3,'京东官方'])
Z(z[21])
Z(z[22])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/74134/13/17695/1537/614478dbE5e335adb/d947f553da5e0327.png'])
Z([3,'直播专属优惠'])
Z(z[21])
Z(z[22])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/108272/40/17468/1657/614478e1Ec1ea6230/f82c7c1e388fcb10.png'])
Z([3,'专业种草推荐'])
Z([[6],[[7],[3,'liveInfo']],[3,'majorLive']])
Z([3,'major-live-video-wrap'])
Z(z[33])
Z([3,'live-wrap'])
Z([[6],[[7],[3,'liveInfo']],[3,'liveList']])
Z([3,'channelId'])
Z([[7],[3,'item']])
Z([[7],[3,'singleShortVideo']])
Z([[7],[3,'dongGuideDialogShow']])
Z([1,false])
Z([1,true])
Z(z[40])
Z([[6],[[7],[3,'bookInfo']],[3,'majorBook']])
Z([3,'major-book-video-wrap'])
Z([3,'getCacheVideoData'])
Z(z[45])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'bookInfo']],[3,'majorBook']],[[6],[[7],[3,'bookInfo']],[3,'bookList']]],[[2,'!='],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,0]]])
Z([3,'book-title-img'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'skinConfig']],[[6],[[7],[3,'skinConfig']],[3,'bookFloorTitle']]],[[6],[[7],[3,'skinConfig']],[3,'bookFloorTitle']],[1,'https://img14.360buyimg.com/imagetools/jfs/t1/90660/8/16459/18957/61446979Ef36e2105/2cc43bebc55d72e7.png']])
Z([3,'book-wrap no-scroll'])
Z([[6],[[7],[3,'bookInfo']],[3,'bookList']])
Z(z[38])
Z([[2,'==='],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,1]])
Z(z[47])
Z(z[39])
Z(z[43])
Z([[2,'==='],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,2]])
Z(z[47])
Z(z[39])
Z(z[42])
Z(z[42])
Z([[2,'>'],[[6],[[6],[[7],[3,'bookInfo']],[3,'bookList']],[3,'length']],[1,2]])
Z(z[47])
Z(z[39])
Z(z[43])
Z(z[42])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'noVideoData']]],[[7],[3,'videoGroupData']]],[[2,'!='],[[6],[[7],[3,'videoGroupData']],[3,'length']],[1,0]]])
Z([3,'group-title-img'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'skinConfig']],[[6],[[7],[3,'skinConfig']],[3,'groupFloorTitle']]],[[6],[[7],[3,'skinConfig']],[3,'groupFloorTitle']],[1,'https://img14.360buyimg.com/imagetools/jfs/t1/207641/28/1734/7312/614aefb5E72cbf8f6/684a60337a72f18e.png']])
Z([3,'group-wrap no-scroll'])
Z([[7],[3,'videoGroupData']])
Z([3,'qrcode'])
Z(z[39])
Z([3,'anchor-container'])
Z([[2,'&&'],[[7],[3,'feedsData']],[[2,'!='],[[6],[[7],[3,'feedsData']],[3,'length']],[1,0]]])
Z([3,'anchor-title-img'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'skinConfig']],[[6],[[7],[3,'skinConfig']],[3,'feedsFloorTitle']]],[[6],[[7],[3,'skinConfig']],[3,'feedsFloorTitle']],[1,'https://img11.360buyimg.com/imagetools/jfs/t1/209265/37/935/19589/61446973E030f2f1c/64f3cf39ab7fa3af.png']])
Z([3,'feeds-wrap'])
Z([[7],[3,'feedsData']])
Z([3,'image'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,0]])
Z(z[39])
Z(z[41])
Z(z[39])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,1]],[[7],[3,'noVideoData']]],[[7],[3,'feedsData']]],[[2,'==='],[[6],[[7],[3,'feedsData']],[3,'length']],[1,0]]],[[7],[3,'videoGroupData']]],[[2,'==='],[[6],[[7],[3,'videoGroupData']],[3,'length']],[1,0]]])
Z([3,'no-data'])
Z([3,'\n        活动太火爆啦，还是去买买买吧~\n    '])
Z([3,'setDongHide'])
Z(z[41])
Z(z[90])
Z(z[47])
Z([[7],[3,'subsGuider']])
Z([3,'onCloseGuide'])
Z([[6],[[7],[3,'popData']],[3,'taskStatus']])
Z([[6],[[7],[3,'popData']],[3,'activityInfo']])
Z([3,'onLogined'])
Z([3,'showImgUpload'])
Z([[7],[3,'assistLiveInfo']])
Z(z[96])
Z([3,'true'])
Z([[6],[[7],[3,'popData']],[3,'showUpload']])
Z([[6],[[7],[3,'popData']],[3,'activityId']])
Z([3,'onUploadRes'])
Z([[6],[[6],[[7],[3,'popData']],[3,'activityInfo']],[3,'endTime']])
Z([[6],[[7],[3,'assistLiveInfo']],[3,'videoId']])
Z([3,'onCloseReward'])
Z([3,'width: 100%;'])
Z([[6],[[7],[3,'popData']],[3,'rewardStatus']])
Z(z[97])
Z(z[104])
Z([[6],[[7],[3,'popData']],[3,'drawType']])
Z([[6],[[7],[3,'popData']],[3,'inviteLevel']])
Z(z[100])
Z(z[110])
Z([[6],[[7],[3,'floating']],[3,'type']])
Z([3,'onFloatingTap'])
Z([[6],[[7],[3,'floating']],[3,'logo']])
Z([[6],[[7],[3,'floating']],[3,'noClose']])
Z([3,'pos-floating'])
Z([3,'onCloseInvite'])
Z(z[109])
Z([[6],[[7],[3,'popData']],[3,'inviteStatus']])
Z(z[104])
Z([3,'inviteBtnTap'])
Z([[6],[[7],[3,'popData']],[3,'inviteInfo']])
Z(z[124])
Z([[6],[[7],[3,'popData']],[3,'ruleUrl']])
Z(z[107])
Z([3,'onCloseAssist'])
Z([[6],[[7],[3,'assistInfo']],[3,'type']])
Z(z[104])
Z([3,'onAssistTap'])
Z([[7],[3,'assistInfo']])
Z(z[100])
Z([3,'onCloseInteractTask'])
Z([[6],[[7],[3,'popData']],[3,'interactTaskStatus']])
Z([3,'onCloseSignResult'])
Z([[6],[[7],[3,'dialog']],[3,'signDialogShow']])
Z(z[140])
Z(z[139])
Z([3,'signDialog'])
Z([3,'video'])
Z([[6],[[7],[3,'dialog']],[3,'signData']])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_19=true;
var x=['./pages/video_channel/index/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_19_1()
var cBS=e_[x[0]].i
_ai(cBS,x[1],e_,x[0],1,1)
_ai(cBS,x[2],e_,x[0],2,2)
var oDS=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oFS=_n('view')
_rz(z,oFS,'class',2,e,s,gg)
var lGS=_n('nav-bar')
_rz(z,lGS,'navBarData',3,e,s,gg)
_(oFS,lGS)
_(oDS,oFS)
var aHS=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var tIS=_v()
_(aHS,tIS)
if(_oz(z,6,e,s,gg)){tIS.wxVkey=1
var eJS=_mz(z,'view',['bind:tap',7,'class',1],[],e,s,gg)
var bKS=_mz(z,'image',['binderror',9,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(eJS,bKS)
var oLS=_n('text')
_rz(z,oLS,'class',15,e,s,gg)
var xMS=_oz(z,16,e,s,gg)
_(oLS,xMS)
_(eJS,oLS)
_(tIS,eJS)
}
var oNS=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(aHS,oNS)
tIS.wxXCkey=1
_(oDS,aHS)
var fOS=_n('view')
_rz(z,fOS,'class',19,e,s,gg)
var cSS=_n('view')
_rz(z,cSS,'class',20,e,s,gg)
var oTS=_n('view')
_rz(z,oTS,'class',21,e,s,gg)
var lUS=_mz(z,'image',['class',22,'src',1],[],e,s,gg)
_(oTS,lUS)
var aVS=_n('text')
var tWS=_oz(z,24,e,s,gg)
_(aVS,tWS)
_(oTS,aVS)
_(cSS,oTS)
var eXS=_n('view')
_rz(z,eXS,'class',25,e,s,gg)
var bYS=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(eXS,bYS)
var oZS=_n('text')
var x1S=_oz(z,28,e,s,gg)
_(oZS,x1S)
_(eXS,oZS)
_(cSS,eXS)
var o2S=_n('view')
_rz(z,o2S,'class',29,e,s,gg)
var f3S=_mz(z,'image',['class',30,'src',1],[],e,s,gg)
_(o2S,f3S)
var c4S=_n('text')
var h5S=_oz(z,32,e,s,gg)
_(c4S,h5S)
_(o2S,c4S)
_(cSS,o2S)
_(fOS,cSS)
var cPS=_v()
_(fOS,cPS)
if(_oz(z,33,e,s,gg)){cPS.wxVkey=1
var o6S=_n('view')
_rz(z,o6S,'class',34,e,s,gg)
var c7S=_n('major-live-video')
_rz(z,c7S,'liveInfo',35,e,s,gg)
_(o6S,c7S)
_(cPS,o6S)
}
var o8S=_n('view')
_rz(z,o8S,'class',36,e,s,gg)
var a0S=_v()
_(o8S,a0S)
var tAT=function(bCT,eBT,oDT,gg){
var oFT=_n('living-video')
_rz(z,oFT,'liveInfo',39,bCT,eBT,gg)
_(oDT,oFT)
return oDT
}
a0S.wxXCkey=4
_2z(z,37,tAT,e,s,gg,a0S,'item','index','channelId')
var l9S=_v()
_(o8S,l9S)
if(_oz(z,40,e,s,gg)){l9S.wxVkey=1
var fGT=_mz(z,'small-video',['dongGuideDialogShow',41,'isCommon',1,'isLiveCover',2,'smallVideoInfo',3],[],e,s,gg)
_(l9S,fGT)
}
l9S.wxXCkey=1
l9S.wxXCkey=3
_(fOS,o8S)
var hQS=_v()
_(fOS,hQS)
if(_oz(z,45,e,s,gg)){hQS.wxVkey=1
var cHT=_n('view')
_rz(z,cHT,'class',46,e,s,gg)
var hIT=_mz(z,'major-book-video',['bindrefreshbook',47,'bookInfo',1],[],e,s,gg)
_(cHT,hIT)
_(hQS,cHT)
}
var oRS=_v()
_(fOS,oRS)
if(_oz(z,49,e,s,gg)){oRS.wxVkey=1
var oJT=_mz(z,'image',['class',50,'src',1],[],e,s,gg)
_(oRS,oJT)
}
var cKT=_n('view')
_rz(z,cKT,'class',52,e,s,gg)
var oLT=_v()
_(cKT,oLT)
var lMT=function(tOT,aNT,ePT,gg){
var oRT=_n('view')
var xST=_v()
_(oRT,xST)
if(_oz(z,55,tOT,aNT,gg)){xST.wxVkey=1
var cVT=_mz(z,'book-video',['bindrefreshbook',56,'bookInfo',1,'isSingle',2],[],tOT,aNT,gg)
_(xST,cVT)
}
var oTT=_v()
_(oRT,oTT)
if(_oz(z,59,tOT,aNT,gg)){oTT.wxVkey=1
var hWT=_mz(z,'book-video',['bindrefreshbook',60,'bookInfo',1,'isCommon',2,'isSingle',3],[],tOT,aNT,gg)
_(oTT,hWT)
}
var fUT=_v()
_(oRT,fUT)
if(_oz(z,64,tOT,aNT,gg)){fUT.wxVkey=1
var oXT=_mz(z,'book-video',['bindrefreshbook',65,'bookInfo',1,'isCommon',2,'isSingle',3],[],tOT,aNT,gg)
_(fUT,oXT)
}
xST.wxXCkey=1
xST.wxXCkey=3
oTT.wxXCkey=1
oTT.wxXCkey=3
fUT.wxXCkey=1
fUT.wxXCkey=3
_(ePT,oRT)
return ePT
}
oLT.wxXCkey=4
_2z(z,53,lMT,e,s,gg,oLT,'item','index','channelId')
_(fOS,cKT)
var cYT=_n('view')
var oZT=_v()
_(cYT,oZT)
if(_oz(z,69,e,s,gg)){oZT.wxVkey=1
var l1T=_mz(z,'image',['class',70,'src',1],[],e,s,gg)
_(oZT,l1T)
}
var a2T=_n('view')
_rz(z,a2T,'class',72,e,s,gg)
var t3T=_v()
_(a2T,t3T)
var e4T=function(o6T,b5T,x7T,gg){
var f9T=_n('video-group')
_rz(z,f9T,'groupInfo',75,o6T,b5T,gg)
_(x7T,f9T)
return x7T
}
t3T.wxXCkey=4
_2z(z,73,e4T,e,s,gg,t3T,'item','index','qrcode')
_(cYT,a2T)
oZT.wxXCkey=1
_(fOS,cYT)
var c0T=_n('view')
_rz(z,c0T,'class',76,e,s,gg)
var hAU=_v()
_(c0T,hAU)
if(_oz(z,77,e,s,gg)){hAU.wxVkey=1
var oBU=_mz(z,'image',['class',78,'src',1],[],e,s,gg)
_(hAU,oBU)
}
var cCU=_n('view')
_rz(z,cCU,'class',80,e,s,gg)
var oDU=_v()
_(cCU,oDU)
var lEU=function(tGU,aFU,eHU,gg){
var oJU=_n('view')
var xKU=_v()
_(oJU,xKU)
if(_oz(z,83,tGU,aFU,gg)){xKU.wxVkey=1
var oLU=_n('feeds')
_rz(z,oLU,'skuInfo',84,tGU,aFU,gg)
_(xKU,oLU)
}
else{xKU.wxVkey=2
var fMU=_mz(z,'small-video',['dongGuideDialogShow',85,'smallVideoInfo',1],[],tGU,aFU,gg)
_(xKU,fMU)
}
xKU.wxXCkey=1
xKU.wxXCkey=3
xKU.wxXCkey=3
_(eHU,oJU)
return eHU
}
oDU.wxXCkey=4
_2z(z,81,lEU,e,s,gg,oDU,'item','index','image')
_(c0T,cCU)
hAU.wxXCkey=1
_(fOS,c0T)
cPS.wxXCkey=1
cPS.wxXCkey=3
hQS.wxXCkey=1
hQS.wxXCkey=3
oRS.wxXCkey=1
_(oDS,fOS)
var cES=_v()
_(oDS,cES)
if(_oz(z,87,e,s,gg)){cES.wxVkey=1
var cNU=_n('view')
_rz(z,cNU,'class',88,e,s,gg)
var hOU=_oz(z,89,e,s,gg)
_(cNU,hOU)
_(cES,cNU)
}
cES.wxXCkey=1
_(r,oDS)
var oPU=_mz(z,'popup',['bindclose',90,'show',1],[],e,s,gg)
var cQU=_mz(z,'dialog-dong-dong',['bind:close',92,'bind:refreshpagedata',1],[],e,s,gg)
_(oPU,cQU)
_(r,oPU)
var oRU=_n('subscribe-guider')
_rz(z,oRU,'props',94,e,s,gg)
_(r,oRU)
var lSU=_mz(z,'popup',['bindclose',95,'show',1],[],e,s,gg)
var aTU=_mz(z,'follow-guide',['activityData',97,'bindlogined',1,'bindshowimgupload',2,'liveInfo',3,'taskStatus',4],[],e,s,gg)
_(lSU,aTU)
_(r,lSU)
var tUU=_mz(z,'popup',['noClose',102,'show',1],[],e,s,gg)
var eVU=_mz(z,'upload-img',['actId',104,'binduploadstatus',1,'endTime',2,'videoId',3],[],e,s,gg)
_(tUU,eVU)
_(r,tUU)
var bWU=_mz(z,'popup',['bindclose',108,'contentStyle',1,'show',2],[],e,s,gg)
var oXU=_mz(z,'my-reward',['activityData',111,'activityId',1,'drawType',2,'inviteLevel',3,'liveInfo',4,'rewardStatus',5],[],e,s,gg)
_(bWU,oXU)
_(r,bWU)
var hCS=_v()
_(r,hCS)
if(_oz(z,117,e,s,gg)){hCS.wxVkey=1
var xYU=_mz(z,'floating',['bindclick',118,'logo',1,'noClose',2,'posf',3],[],e,s,gg)
_(hCS,xYU)
}
var oZU=_mz(z,'popup',['bindclose',122,'contentStyle',1,'show',2],[],e,s,gg)
var f1U=_mz(z,'invite-friend',['activityId',125,'bindtapstatus',1,'inviteInfo',2,'inviteStatus',3,'ruleUrl',4,'videoId',5],[],e,s,gg)
_(oZU,f1U)
_(r,oZU)
var c2U=_mz(z,'popup',['bindclose',131,'show',1],[],e,s,gg)
var h3U=_mz(z,'help-error-cases',['activityId',133,'bindonassisttap',1,'errorInfo',2,'liveInfo',3],[],e,s,gg)
_(c2U,h3U)
_(r,c2U)
var o4U=_mz(z,'interact-task',['bindclose',137,'show',1],[],e,s,gg)
_(r,o4U)
var c5U=_mz(z,'popup',['bindclose',139,'show',1],[],e,s,gg)
var o6U=_v()
_(c5U,o6U)
if(_oz(z,141,e,s,gg)){o6U.wxVkey=1
var l7U=_mz(z,'sign-dialog',['bindclose',142,'id',1,'pageId',2,'signData',3],[],e,s,gg)
_(o6U,l7U)
}
o6U.wxXCkey=1
o6U.wxXCkey=3
_(r,c5U)
var a8U=_v()
_(r,a8U)
var t9U=_oz(z,147,e,s,gg)
var e0U=_gd(x[0],t9U,e_,d_)
if(e0U){
var bAV=_1z(z,146,e,s,gg) || {}
var cur_globalf=gg.f
a8U.wxXCkey=3
e0U(bAV,bAV,a8U,gg)
gg.f=cur_globalf
}
else _w(t9U,x[0],91,14)
var oBV=_v()
_(r,oBV)
var xCV=_oz(z,149,e,s,gg)
var oDV=_gd(x[0],xCV,e_,d_)
if(oDV){
var fEV=_1z(z,148,e,s,gg) || {}
var cur_globalf=gg.f
oBV.wxXCkey=3
oDV(fEV,fEV,oBV,gg)
gg.f=cur_globalf
}
else _w(xCV,x[0],92,14)
hCS.wxXCkey=1
hCS.wxXCkey=3
cBS.pop()
cBS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/index/index.wxml'] = [$gwx11_XC_19, './pages/video_channel/index/index.wxml'];else __wxAppCode__['pages/video_channel/index/index.wxml'] = $gwx11_XC_19( './pages/video_channel/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/index/index.wxss'] = setCssToHead([[2,"./common/toast/toast.wxss"],[2,"./pages/video_channel/styles/common.wxss"],".",[1],"page-wrapper{min-height:100vh;height:100%;box-sizing:border-content;font-family:PingFangSC;background:url(https://img14.360buyimg.com/imagetools/jfs/t1/208406/21/790/76809/61430bc6E216a0f9a/82dd19688e6d8ca7.png);background-repeat:no-repeat;background-size:100% auto;background-color:#f2f2f2}\n.",[1],"page-wrapper .",[1],"nav-back-btn{position:absolute;width:0;height:0;left:0;top:0}\n.",[1],"page-wrapper .",[1],"nav-back-btn .",[1],"nav-bar{width:",[0,100],"}\n.",[1],"page-wrapper .",[1],"nav-back-btn .",[1],"nav-bar__container__main-content{display:none}\n.",[1],"page-wrapper .",[1],"page-header{width:100%;height:",[0,189],";margin-bottom:",[0,25],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;box-sizing:border-box;position:relative}\n.",[1],"page-wrapper .",[1],"page-header .",[1],"interact-task-in{position:absolute;width:",[0,122],";height:",[0,100],";left:",[0,100],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"page-wrapper .",[1],"page-header .",[1],"interact-task-in .",[1],"img{width:100%;height:100%}\n.",[1],"page-wrapper .",[1],"page-header .",[1],"interact-task-in .",[1],"text{position:absolute;bottom:",[0,19],";left:0;width:",[0,105],";height:",[0,30],";line-height:",[0,30],";text-align:center;font-size:",[0,18],";font-family:PingFangSC;font-weight:500;color:#c50000}\n.",[1],"page-wrapper .",[1],"page-header .",[1],"title-img{width:",[0,292],";height:",[0,53],"}\n.",[1],"page-wrapper .",[1],"page-content{padding-left:",[0,20],";padding-right:",[0,20],"}\n.",[1],"page-wrapper .",[1],"no-data{width:100%;margin-top:",[0,200],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"page-wrapper .",[1],"recommend-wrap{margin:0 auto ",[0,25],";-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:space-around;justify-content:space-around;width:",[0,514],";height:",[0,32],";font-size:",[0,20],";line-height:1;font-family:PingFangSC;background:linear-gradient(90deg,#ff6f37,#ffd244);border-radius:",[0,16],";color:#fff}\n.",[1],"page-wrapper .",[1],"recommend-wrap,.",[1],"page-wrapper .",[1],"recommend-wrap .",[1],"recommend-item{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"page-wrapper .",[1],"recommend-wrap .",[1],"recommend-img{width:",[0,25],";height:",[0,24],"}\n.",[1],"page-wrapper .",[1],"major-live-video-wrap{margin-bottom:",[0,31],"}\n.",[1],"page-wrapper .",[1],"live-wrap{margin-right:",[0,-20],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"page-wrapper .",[1],"book-title-img{width:",[0,320],";height:",[0,37],";display:block;margin:",[0,30]," auto ",[0,22],"}\n.",[1],"page-wrapper .",[1],"book-wrap{margin-top:",[0,32],";margin-right:",[0,-20],";display:-webkit-flex;display:flex;-webkit-flex-wrap:row;flex-wrap:row;overflow-x:auto;overflow-y:hidden}\n.",[1],"page-wrapper .",[1],"group-title-img{display:block;margin:",[0,32]," auto ",[0,25],";width:",[0,352],";height:",[0,36],"}\n.",[1],"page-wrapper .",[1],"anchor-title-img{display:block;margin:",[0,47]," auto ",[0,22],";width:",[0,352],";height:",[0,36],"}\n.",[1],"page-wrapper .",[1],"group-wrap{overflow-x:auto;padding-top:",[0,51],"}\n.",[1],"page-wrapper .",[1],"feeds-wrap,.",[1],"page-wrapper .",[1],"group-wrap{margin-right:",[0,-20],";display:-webkit-flex;display:flex}\n.",[1],"page-wrapper .",[1],"feeds-wrap{-webkit-flex-direction:row;flex-direction:row;-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"pos-floating{bottom:",[0,240],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/video_channel/index/index.wxss:1:493)",{path:"./pages/video_channel/index/index.wxss"});
}$gwx11_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_20 || [];
function gz$gwx11_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([a,[3,'toast-warpper '],[[2,'?:'],[[7],[3,'visible']],[1,'toast-action'],[1,'']]])
Z([3,'none'])
Z([3,'false'])
Z([3,'toast-container'])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_20=true;
var x=['./pages/video_channel/interact-task/common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_20_1()
var hGV=_v()
_(r,hGV)
if(_oz(z,0,e,s,gg)){hGV.wxVkey=1
var oHV=_mz(z,'view',['class',1,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var cIV=_mz(z,'view',['class',4,'hoverClass',1,'hoverStopPropagation',2],[],e,s,gg)
var oJV=_n('slot')
_(cIV,oJV)
_(oHV,cIV)
_(hGV,oHV)
}
hGV.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/common/toast/toast.wxml'] = [$gwx11_XC_20, './pages/video_channel/interact-task/common/toast/toast.wxml'];else __wxAppCode__['pages/video_channel/interact-task/common/toast/toast.wxml'] = $gwx11_XC_20( './pages/video_channel/interact-task/common/toast/toast.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/common/toast/toast.wxss'] = setCssToHead([".",[1],"toast-warpper{position:fixed;left:50%;top:60%;-webkit-transform:translate(-50%,-61.8%);transform:translate(-50%,-61.8%);z-index:9999;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;box-sizing:border-box;border-radius:",[0,10],";background:rgba(0,0,0,.7);opacity:0}\n.",[1],"toast-warpper.",[1],"toast-action{transition:all .3s ease-out;top:50%;opacity:1}\n.",[1],"toast-warpper .",[1],"toast-container{box-sizing:border-box;font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:#fff;min-width:",[0,200],";text-align:center;padding:",[0,20]," ",[0,40],";overflow:hidden}\n",],undefined,{path:"./pages/video_channel/interact-task/common/toast/toast.wxss"});
}$gwx11_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_21 || [];
function gz$gwx11_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-center-wrap'])
Z([3,'handleClose'])
Z([3,'icon-close'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/156939/6/22361/598/61810b91Ef4b366df/ac5dadfd4da08b22.png'])
Z([3,'exchange-center-header'])
Z([3,'兑换中心'])
Z([[2,'&&'],[[7],[3,'redPacketList']],[[2,'!='],[[6],[[7],[3,'redPacketList']],[3,'length']],[1,0]]])
Z([3,'exchange-center-container'])
Z([[7],[3,'redPacketList']])
Z([3,'encryptAssignmentId'])
Z([3,'exchange-center-content'])
Z([[7],[3,'item']])
Z([3,'getRedPacketList'])
Z(z[11])
Z([3,'empty-container'])
Z([3,'icon-empty'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/162389/7/25526/25461/61692915Ebf95ad5f/0855a20571de5ee0.png'])
Z([3,'empty-txt'])
Z([3,'暂无可兑换的奖励'])
Z([3,'icon-coin-left'])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/173435/28/27635/3244/6188dcccE75854a5e/07f6275461ae2152.png'])
Z([3,'icon-coin-right'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/170185/40/21063/2795/6188dcc5E643cab41/69e7c5ecfb125aac.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_21=true;
var x=['./pages/video_channel/interact-task/components/exchange-center/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_21_1()
var aLV=_n('view')
_rz(z,aLV,'class',0,e,s,gg)
var eNV=_mz(z,'image',['catchtap',1,'class',1,'src',2],[],e,s,gg)
_(aLV,eNV)
var bOV=_n('view')
_rz(z,bOV,'class',4,e,s,gg)
var oPV=_oz(z,5,e,s,gg)
_(bOV,oPV)
_(aLV,bOV)
var tMV=_v()
_(aLV,tMV)
if(_oz(z,6,e,s,gg)){tMV.wxVkey=1
var xQV=_n('view')
_rz(z,xQV,'class',7,e,s,gg)
var oRV=_v()
_(xQV,oRV)
var fSV=function(hUV,cTV,oVV,gg){
var oXV=_n('view')
_rz(z,oXV,'class',10,hUV,cTV,gg)
var lYV=_v()
_(oXV,lYV)
if(_oz(z,11,hUV,cTV,gg)){lYV.wxVkey=1
var aZV=_mz(z,'exchange-item',['bindrefresh',12,'redPacketInfo',1],[],hUV,cTV,gg)
_(lYV,aZV)
}
lYV.wxXCkey=1
lYV.wxXCkey=3
_(oVV,oXV)
return oVV
}
oRV.wxXCkey=4
_2z(z,8,fSV,e,s,gg,oRV,'item','index','encryptAssignmentId')
_(tMV,xQV)
}
else{tMV.wxVkey=2
var t1V=_n('view')
_rz(z,t1V,'class',14,e,s,gg)
var e2V=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(t1V,e2V)
var b3V=_n('view')
_rz(z,b3V,'class',17,e,s,gg)
var o4V=_oz(z,18,e,s,gg)
_(b3V,o4V)
_(t1V,b3V)
_(tMV,t1V)
}
var x5V=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(aLV,x5V)
var o6V=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(aLV,o6V)
tMV.wxXCkey=1
tMV.wxXCkey=3
_(r,aLV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxml'] = [$gwx11_XC_21, './pages/video_channel/interact-task/components/exchange-center/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxml'] = $gwx11_XC_21( './pages/video_channel/interact-task/components/exchange-center/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/exchange-center/index.wxss'] = setCssToHead([".",[1],"exchange-center-wrap{position:relative;width:",[0,750],";height:",[0,1167],";padding-top:",[0,343],";box-sizing:border-box;background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/198729/15/15765/71044/61810aedE710b489c/2ef30c02e076bc31.png);background-repeat:no-repeat;background-size:100%}\n.",[1],"exchange-center-wrap .",[1],"icon-coin-left{width:",[0,47],";height:",[0,74],";position:absolute;top:",[0,409],";left:0}\n.",[1],"exchange-center-wrap .",[1],"icon-coin-right{width:",[0,50],";height:",[0,48],";position:absolute;bottom:",[0,112],";right:0}\n.",[1],"exchange-center-wrap .",[1],"icon-close{position:absolute;top:",[0,365],";right:",[0,20],";width:",[0,24],";height:",[0,24],";padding:",[0,10],"}\n.",[1],"exchange-center-wrap .",[1],"exchange-center-header{margin:0 0 ",[0,52],";width:100%;text-align:center;height:",[0,36],";line-height:1;font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#ae512d}\n.",[1],"exchange-center-wrap .",[1],"exchange-center-container{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-flex-direction:row;flex-direction:row;padding:0 ",[0,28],";margin-right:",[0,-23],";margin-top:",[0,-23],"}\n.",[1],"exchange-center-wrap .",[1],"exchange-center-content{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-right:",[0,23],"}\n.",[1],"exchange-center-wrap .",[1],"empty-container{margin:",[0,52]," auto;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;width:",[0,678],";height:",[0,700],";background:linear-gradient(270deg,#fff7e9,#fff);border-radius:",[0,16],"}\n.",[1],"exchange-center-wrap .",[1],"empty-container .",[1],"icon-empty{margin-top:",[0,99],";width:",[0,247],";height:",[0,249],"}\n.",[1],"exchange-center-wrap .",[1],"empty-container .",[1],"empty-txt{margin-top:",[0,18],";font-size:",[0,36],";font-family:PingFangSC;font-weight:400;color:#ae512d}\n",],undefined,{path:"./pages/video_channel/interact-task/components/exchange-center/index.wxss"});
}$gwx11_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_22 || [];
function gz$gwx11_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'history-item-container'])
Z([3,'red-packet-left'])
Z([3,'red-value ellipse'])
Z([a,[[6],[[7],[3,'historyInfo']],[3,'rewardValue']]])
Z([3,'price-tag'])
Z([3,'元'])
Z([3,'red-packet-right'])
Z([3,'title'])
Z([3,'京东无门槛红包'])
Z([[6],[[7],[3,'historyInfo']],[3,'rewardChannel']])
Z([3,'desc'])
Z([3,'直播币兑换获得'])
Z([3,'img'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/201702/4/11166/1674/6166ca10E38526471/59534afa3a2bd879.png'])
Z(z[10])
Z([3,'连续签到7天获得'])
Z([[6],[[7],[3,'historyInfo']],[3,'endTime']])
Z([3,'time-range'])
Z([a,[3,'有效期至：'],[[6],[[7],[3,'historyInfo']],[3,'endTime']]])
Z([[7],[3,'exchangeSuccessShow']])
Z(z[19])
Z([3,'onCloseExchangeSuccess'])
Z([[7],[3,'redPacketInfo']])
Z([[7],[3,'exchangefailShow']])
Z(z[23])
Z([3,'onCloseExchangefail'])
Z([[7],[3,'failInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_22=true;
var x=['./pages/video_channel/interact-task/components/exchange-history-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_22_1()
var c8V=_n('view')
_rz(z,c8V,'class',0,e,s,gg)
var h9V=_n('view')
_rz(z,h9V,'class',1,e,s,gg)
var o0V=_n('view')
_rz(z,o0V,'class',2,e,s,gg)
var cAW=_n('text')
var oBW=_oz(z,3,e,s,gg)
_(cAW,oBW)
_(o0V,cAW)
var lCW=_n('text')
_rz(z,lCW,'class',4,e,s,gg)
var aDW=_oz(z,5,e,s,gg)
_(lCW,aDW)
_(o0V,lCW)
_(h9V,o0V)
_(c8V,h9V)
var tEW=_n('view')
_rz(z,tEW,'class',6,e,s,gg)
var oHW=_n('view')
_rz(z,oHW,'class',7,e,s,gg)
var xIW=_oz(z,8,e,s,gg)
_(oHW,xIW)
_(tEW,oHW)
var eFW=_v()
_(tEW,eFW)
if(_oz(z,9,e,s,gg)){eFW.wxVkey=1
var oJW=_n('view')
_rz(z,oJW,'class',10,e,s,gg)
var fKW=_n('text')
var cLW=_oz(z,11,e,s,gg)
_(fKW,cLW)
_(oJW,fKW)
var hMW=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(oJW,hMW)
_(eFW,oJW)
}
else{eFW.wxVkey=2
var oNW=_n('view')
_rz(z,oNW,'class',14,e,s,gg)
var cOW=_n('text')
var oPW=_oz(z,15,e,s,gg)
_(cOW,oPW)
_(oNW,cOW)
_(eFW,oNW)
}
var bGW=_v()
_(tEW,bGW)
if(_oz(z,16,e,s,gg)){bGW.wxVkey=1
var lQW=_n('view')
_rz(z,lQW,'class',17,e,s,gg)
var aRW=_oz(z,18,e,s,gg)
_(lQW,aRW)
_(bGW,lQW)
}
eFW.wxXCkey=1
bGW.wxXCkey=1
_(c8V,tEW)
_(r,c8V)
var tSW=_n('popup')
_rz(z,tSW,'show',19,e,s,gg)
var eTW=_v()
_(tSW,eTW)
if(_oz(z,20,e,s,gg)){eTW.wxVkey=1
var bUW=_mz(z,'exchange-success',['bindclose',21,'redInfo',1],[],e,s,gg)
_(eTW,bUW)
}
eTW.wxXCkey=1
eTW.wxXCkey=3
_(r,tSW)
var oVW=_n('popup')
_rz(z,oVW,'show',23,e,s,gg)
var xWW=_v()
_(oVW,xWW)
if(_oz(z,24,e,s,gg)){xWW.wxVkey=1
var oXW=_mz(z,'fail-common',['bindclose',25,'failInfo',1],[],e,s,gg)
_(xWW,oXW)
}
xWW.wxXCkey=1
xWW.wxXCkey=3
_(r,oVW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-history-item/index.wxml'] = [$gwx11_XC_22, './pages/video_channel/interact-task/components/exchange-history-item/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-history-item/index.wxml'] = $gwx11_XC_22( './pages/video_channel/interact-task/components/exchange-history-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/exchange-history-item/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"history-item-container{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-align-items:center;align-items:center;position:relative;margin-bottom:",[0,20],";width:",[0,679],";height:",[0,177],";background:linear-gradient(270deg,#fff7e9,#fff);border-radius:",[0,16],";padding:",[0,24],";box-sizing:border-box}\n.",[1],"history-item-container .",[1],"red-packet-left{position:relative;width:",[0,138],";height:",[0,129],";box-sizing:border-box;background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img13.360buyimg.com/imagetools/jfs/t1/170752/37/23273/6142/61891160Ec9dd3e1c/e043dfe3e7235805.png)}\n.",[1],"history-item-container .",[1],"red-value{width:",[0,114],";height:",[0,100],";padding-top:",[0,18],";box-sizing:border-box;background:linear-gradient(130.89deg,#fff3da,#ffebb0);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:transparent;text-align:center}\n.",[1],"history-item-container .",[1],"red-value .",[1],"price-tag{font-size:",[0,18],"}\n.",[1],"history-item-container .",[1],"red-packet-right{margin-left:",[0,54],"}\n.",[1],"history-item-container .",[1],"red-packet-right .",[1],"title{margin-bottom:",[0,9],";line-height:",[0,45],";height:",[0,45],";font-size:",[0,32],";font-family:PingFangSC;font-weight:600;color:#1a191a}\n.",[1],"history-item-container .",[1],"red-packet-right .",[1],"desc{width:",[0,227],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;padding:0 ",[0,20],";margin-bottom:",[0,14],";line-height:",[0,38],";height:",[0,38],";background:#ffe9c7;border-radius:",[0,19],";font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:rgba(174,81,45,.8)}\n.",[1],"history-item-container .",[1],"red-packet-right .",[1],"desc .",[1],"img{margin-left:",[0,10],";width:",[0,21],";height:",[0,21],"}\n.",[1],"history-item-container .",[1],"red-packet-right .",[1],"time-range{line-height:",[0,30],";font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:#9b9b9b}\n",],undefined,{path:"./pages/video_channel/interact-task/components/exchange-history-item/index.wxss"});
}$gwx11_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_23 || [];
function gz$gwx11_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exchange-history-wrap'])
Z([3,'handleClose'])
Z([3,'icon-close'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/156939/6/22361/598/61810b91Ef4b366df/ac5dadfd4da08b22.png'])
Z([3,'exchange-history-header'])
Z([3,'我的奖励'])
Z([[2,'&&'],[[7],[3,'historyData']],[[2,'!='],[[6],[[7],[3,'historyData']],[3,'length']],[1,0]]])
Z([3,'margin: 0 auto'])
Z([3,'second-title'])
Z([3,'奖励使用记录在【我的-红包】查看'])
Z([3,'exchange-history-container'])
Z([[7],[3,'historyData']])
Z([3,'time'])
Z([3,'exchange-history-content'])
Z(z[12])
Z([a,[3,'·'],[[6],[[7],[3,'item']],[3,'time']]])
Z([3,'historyItem'])
Z([[6],[[7],[3,'item']],[3,'data']])
Z([3,'index'])
Z([[7],[3,'historyItem']])
Z([3,'more-wrap'])
Z([3,'more-txt'])
Z([3,'——仅展示最近30条奖励记录——'])
Z([3,'empty-container'])
Z([3,'icon-empty'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/162389/7/25526/25461/61692915Ebf95ad5f/0855a20571de5ee0.png'])
Z([3,'empty-txt'])
Z([3,'暂未获得奖品'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_23=true;
var x=['./pages/video_channel/interact-task/components/exchange-history/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_23_1()
var cZW=_n('view')
_rz(z,cZW,'class',0,e,s,gg)
var o2W=_mz(z,'image',['catchtap',1,'class',1,'src',2],[],e,s,gg)
_(cZW,o2W)
var c3W=_n('view')
_rz(z,c3W,'class',4,e,s,gg)
var o4W=_oz(z,5,e,s,gg)
_(c3W,o4W)
_(cZW,c3W)
var h1W=_v()
_(cZW,h1W)
if(_oz(z,6,e,s,gg)){h1W.wxVkey=1
var l5W=_n('view')
_rz(z,l5W,'style',7,e,s,gg)
var a6W=_n('view')
_rz(z,a6W,'class',8,e,s,gg)
var t7W=_oz(z,9,e,s,gg)
_(a6W,t7W)
_(l5W,a6W)
var e8W=_n('view')
_rz(z,e8W,'class',10,e,s,gg)
var b9W=_v()
_(e8W,b9W)
var o0W=function(oBX,xAX,fCX,gg){
var hEX=_n('view')
_rz(z,hEX,'class',13,oBX,xAX,gg)
var oFX=_n('view')
_rz(z,oFX,'class',14,oBX,xAX,gg)
var cGX=_oz(z,15,oBX,xAX,gg)
_(oFX,cGX)
_(hEX,oFX)
var oHX=_v()
_(hEX,oHX)
var lIX=function(tKX,aJX,eLX,gg){
var oNX=_n('view')
var xOX=_n('exchange-history-item')
_rz(z,xOX,'historyInfo',19,tKX,aJX,gg)
_(oNX,xOX)
_(eLX,oNX)
return eLX
}
oHX.wxXCkey=4
_2z(z,17,lIX,oBX,xAX,gg,oHX,'historyItem','index','index')
_(fCX,hEX)
return fCX
}
b9W.wxXCkey=4
_2z(z,11,o0W,e,s,gg,b9W,'item','index','time')
_(l5W,e8W)
var oPX=_n('view')
_rz(z,oPX,'class',20,e,s,gg)
var fQX=_n('view')
_rz(z,fQX,'class',21,e,s,gg)
var cRX=_oz(z,22,e,s,gg)
_(fQX,cRX)
_(oPX,fQX)
_(l5W,oPX)
_(h1W,l5W)
}
else{h1W.wxVkey=2
var hSX=_n('view')
_rz(z,hSX,'class',23,e,s,gg)
var oTX=_mz(z,'image',['class',24,'src',1],[],e,s,gg)
_(hSX,oTX)
var cUX=_n('view')
_rz(z,cUX,'class',26,e,s,gg)
var oVX=_oz(z,27,e,s,gg)
_(cUX,oVX)
_(hSX,cUX)
_(h1W,hSX)
}
h1W.wxXCkey=1
h1W.wxXCkey=3
_(r,cZW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxml'] = [$gwx11_XC_23, './pages/video_channel/interact-task/components/exchange-history/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxml'] = $gwx11_XC_23( './pages/video_channel/interact-task/components/exchange-history/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/exchange-history/index.wxss'] = setCssToHead([".",[1],"exchange-history-wrap{position:relative;width:",[0,750],";height:",[0,976],";box-sizing:border-box;background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/214924/35/3110/40918/61839c96E77042240/d100a270b31f5319.png);background-repeat:no-repeat;background-size:100%}\n.",[1],"exchange-history-wrap .",[1],"icon-close{position:absolute;top:",[0,54],";right:",[0,48],";width:",[0,24],";height:",[0,24],"}\n.",[1],"exchange-history-wrap .",[1],"exchange-history-header{padding-top:",[0,18],";width:100%;text-align:center;height:",[0,36],";line-height:1;font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#ae512d}\n.",[1],"exchange-history-wrap .",[1],"exchange-history-container{overflow-y:auto;max-height:",[0,770],"}\n.",[1],"exchange-history-wrap .",[1],"exchange-history-content{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;padding:0 ",[0,28],";-webkit-justify-content:center;justify-content:center}\n.",[1],"exchange-history-wrap .",[1],"exchange-history-content .",[1],"time{width:",[0,679],";height:",[0,30],";line-height:",[0,30],";margin-bottom:",[0,9],";margin-top:",[0,4],";font-size:",[0,22],";font-family:PingFangSC;font-weight:500;color:#ae512d}\n.",[1],"exchange-history-wrap .",[1],"desc{font-size:22px}\n.",[1],"exchange-history-wrap .",[1],"desc,.",[1],"exchange-history-wrap .",[1],"second-title{margin-bottom:",[0,8],";font-family:PingFangSC;font-weight:400;color:grey}\n.",[1],"exchange-history-wrap .",[1],"second-title{margin-top:",[0,42],";font-size:",[0,22],";text-align:center}\n.",[1],"exchange-history-wrap .",[1],"more-wrap{position:fixed;bottom:0;left:0;width:100%;margin-top:",[0,23],"}\n.",[1],"exchange-history-wrap .",[1],"more-txt{line-height:",[0,60],";text-align:center;color:#ae512d}\n.",[1],"exchange-history-wrap .",[1],"icon-more{width:",[0,16],";height:",[0,48],";display:block;margin:0 auto}\n.",[1],"exchange-history-wrap .",[1],"empty-container{margin:",[0,52]," auto;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-align-items:center;align-items:center;width:",[0,678],";height:",[0,700],";background:linear-gradient(270deg,#fff7e9,#fff);border-radius:",[0,16],"}\n.",[1],"exchange-history-wrap .",[1],"empty-container .",[1],"icon-empty{margin-top:",[0,99],";width:",[0,247],";height:",[0,249],"}\n.",[1],"exchange-history-wrap .",[1],"empty-container .",[1],"empty-txt{margin-top:",[0,18],";font-size:",[0,36],";font-family:PingFangSC;font-weight:400;color:#ae512d}\n",],undefined,{path:"./pages/video_channel/interact-task/components/exchange-history/index.wxss"});
}$gwx11_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_24 || [];
function gz$gwx11_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'red-packet-container'])
Z([3,'red-packet-content'])
Z([3,'denomination ellipse'])
Z([a,[[6],[[7],[3,'redPacketInfo']],[3,'rewardValue']]])
Z([3,'price-tag'])
Z([3,'元'])
Z([3,'description ellipse'])
Z([3,'无门槛红包'])
Z([3,'red-packet-footer'])
Z([3,'points-wrap'])
Z([3,'points ellipse'])
Z([a,[[6],[[7],[3,'redPacketInfo']],[3,'coinCount']]])
Z([3,'points-img'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/201702/4/11166/1674/6166ca10E38526471/59534afa3a2bd879.png'])
Z([3,'handleExchange'])
Z([3,'btn'])
Z([[7],[3,'item']])
Z([[7],[3,'redPacketInfo']])
Z([a,[3,'shadow '],[[2,'?:'],[[6],[[7],[3,'redPacketInfo']],[3,'completionFlag']],[1,'disabled'],[1,'']]])
Z([3,'text'])
Z([3,'免费兑换'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_24=true;
var x=['./pages/video_channel/interact-task/components/exchange-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_24_1()
var aXX=_n('view')
_rz(z,aXX,'class',0,e,s,gg)
var tYX=_n('view')
_rz(z,tYX,'class',1,e,s,gg)
var eZX=_n('view')
_rz(z,eZX,'class',2,e,s,gg)
var b1X=_n('text')
var o2X=_oz(z,3,e,s,gg)
_(b1X,o2X)
_(eZX,b1X)
var x3X=_n('text')
_rz(z,x3X,'class',4,e,s,gg)
var o4X=_oz(z,5,e,s,gg)
_(x3X,o4X)
_(eZX,x3X)
_(tYX,eZX)
var f5X=_n('view')
_rz(z,f5X,'class',6,e,s,gg)
var c6X=_oz(z,7,e,s,gg)
_(f5X,c6X)
_(tYX,f5X)
_(aXX,tYX)
var h7X=_n('view')
_rz(z,h7X,'class',8,e,s,gg)
var o8X=_n('view')
_rz(z,o8X,'class',9,e,s,gg)
var c9X=_n('text')
_rz(z,c9X,'class',10,e,s,gg)
var o0X=_oz(z,11,e,s,gg)
_(c9X,o0X)
_(o8X,c9X)
var lAY=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(o8X,lAY)
_(h7X,o8X)
var aBY=_mz(z,'view',['catchtap',14,'class',1,'data-item',2,'data-redpacketinfo',3],[],e,s,gg)
var tCY=_n('view')
_rz(z,tCY,'class',18,e,s,gg)
var eDY=_n('view')
_rz(z,eDY,'class',19,e,s,gg)
var bEY=_oz(z,20,e,s,gg)
_(eDY,bEY)
_(tCY,eDY)
_(aBY,tCY)
_(h7X,aBY)
_(aXX,h7X)
_(r,aXX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxml'] = [$gwx11_XC_24, './pages/video_channel/interact-task/components/exchange-item/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxml'] = $gwx11_XC_24( './pages/video_channel/interact-task/components/exchange-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/exchange-item/index.wxss'] = setCssToHead([[2,"./pages/video_channel/styles/common.wxss"],".",[1],"red-packet-container{position:relative;width:",[0,216],";height:",[0,334],";margin-top:",[0,23],";padding-top:",[0,22],";box-sizing:border-box;border-radius:",[0,16],";background:linear-gradient(180deg,#fff,#fff1d9)}\n.",[1],"red-packet-container .",[1],"red-packet-content{position:relative;margin:0 auto;width:",[0,142],";height:",[0,178],";border-bottom-right-radius:",[0,16],";overflow:hidden;border-radius:",[0,8],";background-size:100% 100%;background-repeat:no-repeat;background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/220882/34/2779/7251/61810b96Ed3437e5b/6babd25ad8f8478c.png)}\n.",[1],"red-packet-container .",[1],"red-packet-content .",[1],"bottom-tag{position:absolute;bottom:0;left:0;width:100%;height:",[0,90],";background:linear-gradient(180deg,transparent,rgba(0,0,0,.66));font-family:PingFangSC;color:#fff;overflow:hidden;white-space:nowrap;-o-text-overflow:ellipsis;text-overflow:ellipsis}\n.",[1],"red-packet-container .",[1],"red-packet-content .",[1],"denomination{margin-top:",[0,15],";line-height:",[0,61],";height:",[0,61],";color:#ffebb0;font-size:",[0,44],";font-family:PingFangSC;font-weight:500;width:100%;text-align:center}\n.",[1],"red-packet-container .",[1],"red-packet-content .",[1],"denomination .",[1],"price-tag{font-size:",[0,21],"}\n.",[1],"red-packet-container .",[1],"red-packet-content .",[1],"description{font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:#fff;width:100%;text-align:center}\n.",[1],"red-packet-container .",[1],"red-packet-footer{width:100%}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"points-wrap{line-height:1;padding:",[0,15]," 0;display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#4a4a4a}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"points-img{width:",[0,24],";height:",[0,24],"}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"points{font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#4a4a4a;margin-right:",[0,6],"}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"btn{width:",[0,144],";height:",[0,56],";right:",[0,26],";margin:0 auto;background:radial-gradient(circle at 50% 100%,rgba(255,222,124,.35) 0,rgba(255,235,172,.5) 100%);border-radius:",[0,30],";box-shadow:inset 0 ",[0,1]," ",[0,6]," 0 rgba(255,248,235,.6)}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"btn .",[1],"shadow{width:",[0,144],";height:",[0,60],";line-height:",[0,56],";text-align:center;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,30],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"btn .",[1],"shadow .",[1],"text{font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff9e6}\n.",[1],"red-packet-container .",[1],"red-packet-footer .",[1],"btn .",[1],"disabled{opacity:.6}\n",],undefined,{path:"./pages/video_channel/interact-task/components/exchange-item/index.wxss"});
}$gwx11_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_25 || [];
function gz$gwx11_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'success-container'])
Z([3,'title'])
Z([3,'text'])
Z([3,'left'])
Z([3,'兑换成功'])
Z([3,'right'])
Z([3,'discount'])
Z([a,[[6],[[7],[3,'redInfo']],[3,'discount']]])
Z([3,'price-tag'])
Z([3,'元'])
Z([3,'time-range'])
Z([a,[3,'有效期至：'],[[6],[[7],[3,'redInfo']],[3,'validTime']]])
Z([3,'onButtonClose'])
Z([3,'btn'])
Z(z[2])
Z([3,'开心收下'])
Z([3,'desc'])
Z([3,'—— 无门槛红包 ——'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_25=true;
var x=['./pages/video_channel/interact-task/components/exchange-success/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_25_1()
var xGY=_n('view')
_rz(z,xGY,'class',0,e,s,gg)
var oHY=_n('view')
_rz(z,oHY,'class',1,e,s,gg)
var fIY=_n('view')
_rz(z,fIY,'class',2,e,s,gg)
var cJY=_n('view')
_rz(z,cJY,'class',3,e,s,gg)
_(fIY,cJY)
var hKY=_n('text')
var oLY=_oz(z,4,e,s,gg)
_(hKY,oLY)
_(fIY,hKY)
var cMY=_n('view')
_rz(z,cMY,'class',5,e,s,gg)
_(fIY,cMY)
_(oHY,fIY)
_(xGY,oHY)
var oNY=_n('view')
_rz(z,oNY,'class',6,e,s,gg)
var lOY=_n('text')
var aPY=_oz(z,7,e,s,gg)
_(lOY,aPY)
_(oNY,lOY)
var tQY=_n('text')
_rz(z,tQY,'class',8,e,s,gg)
var eRY=_oz(z,9,e,s,gg)
_(tQY,eRY)
_(oNY,tQY)
_(xGY,oNY)
var bSY=_n('view')
_rz(z,bSY,'class',10,e,s,gg)
var oTY=_oz(z,11,e,s,gg)
_(bSY,oTY)
_(xGY,bSY)
var xUY=_mz(z,'view',['bind:tap',12,'class',1],[],e,s,gg)
var oVY=_n('view')
_rz(z,oVY,'class',14,e,s,gg)
var fWY=_oz(z,15,e,s,gg)
_(oVY,fWY)
_(xUY,oVY)
var cXY=_n('view')
_rz(z,cXY,'class',16,e,s,gg)
var hYY=_oz(z,17,e,s,gg)
_(cXY,hYY)
_(xUY,cXY)
_(xGY,xUY)
_(r,xGY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/exchange-success/index.wxml'] = [$gwx11_XC_25, './pages/video_channel/interact-task/components/exchange-success/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/exchange-success/index.wxml'] = $gwx11_XC_25( './pages/video_channel/interact-task/components/exchange-success/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/exchange-success/index.wxss'] = setCssToHead([".",[1],"success-container{position:relative;background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/161173/14/21907/30648/61827cf3Eb760a697/452cc75bcf3111eb.png);background-repeat:no-repeat;background-size:100% 100%;margin-bottom:",[0,63],";width:",[0,750],";height:",[0,638],";padding-top:",[0,164],";box-sizing:border-box}\n.",[1],"success-container .",[1],"title{margin-bottom:",[0,12],";height:",[0,48],";line-height:",[0,48],";text-align:center}\n.",[1],"success-container .",[1],"title .",[1],"text{position:relative;background-image:linear-gradient(90deg,#b46c33,#ffc16f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:",[0,32],";font-family:PingFangSC;font-weight:500;color:#333}\n.",[1],"success-container .",[1],"title .",[1],"text .",[1],"left,.",[1],"success-container .",[1],"title .",[1],"text .",[1],"right{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,6],";height:",[0,6],";background-color:#ffa20a;border-radius:50%}\n.",[1],"success-container .",[1],"title .",[1],"text .",[1],"left{left:",[0,80],"}\n.",[1],"success-container .",[1],"title .",[1],"text .",[1],"right{right:",[0,80],"}\n.",[1],"success-container .",[1],"discount{text-align:center;height:",[0,145],";line-height:",[0,145],";margin-bottom:",[0,16],";background:linear-gradient(135deg,#e03000,#a20808);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:",[0,104],";font-family:PingFangSC;font-weight:500;color:#4a4a4a}\n.",[1],"success-container .",[1],"discount .",[1],"price-tag{font-size:",[0,50],"}\n.",[1],"success-container .",[1],"time-range{margin-bottom:",[0,77],";text-align:center;height:",[0,30],";line-height:",[0,30],";font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:grey}\n.",[1],"success-container .",[1],"btn{position:relative;margin:0 auto ",[0,12],";width:",[0,376],";height:",[0,116],";padding-top:",[0,26],";box-sizing:border-box;background:url(https://img14.360buyimg.com/imagetools/jfs/t1/146236/24/22144/12572/6184de8cE9141725e/6ae1092586ae6500.png);background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"success-container .",[1],"btn .",[1],"text{line-height:1;text-align:center;font-size:",[0,40],";font-family:PingFangSC;font-weight:600;color:#ae512d;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n.",[1],"success-container .",[1],"desc{position:absolute;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);bottom:",[0,-15],";width:100%;margin-top:",[0,20],";text-align:center;font-size:",[0,20],";font-family:PingFangSC;font-weight:400;color:#fff}\n",],undefined,{path:"./pages/video_channel/interact-task/components/exchange-success/index.wxss"});
}$gwx11_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_26 || [];
function gz$gwx11_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fail-container'])
Z([3,'title'])
Z([3,'text'])
Z([3,'left'])
Z([a,[[6],[[7],[3,'failInfo']],[3,'title']]])
Z([3,'right'])
Z([3,'img'])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/162389/7/25526/25461/61692915Ebf95ad5f/0855a20571de5ee0.png'])
Z([3,'desc'])
Z([a,[[6],[[7],[3,'failInfo']],[3,'desc']]])
Z([3,'onButtonClose'])
Z([3,'btn'])
Z([[7],[3,'failInfo']])
Z([3,'shadow'])
Z(z[2])
Z([a,[[6],[[7],[3,'failInfo']],[3,'btnText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_26=true;
var x=['./pages/video_channel/interact-task/components/fail-common/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_26_1()
var c1Y=_n('view')
_rz(z,c1Y,'class',0,e,s,gg)
var o2Y=_n('view')
_rz(z,o2Y,'class',1,e,s,gg)
var l3Y=_n('view')
_rz(z,l3Y,'class',2,e,s,gg)
var a4Y=_n('view')
_rz(z,a4Y,'class',3,e,s,gg)
_(l3Y,a4Y)
var t5Y=_n('text')
var e6Y=_oz(z,4,e,s,gg)
_(t5Y,e6Y)
_(l3Y,t5Y)
var b7Y=_n('view')
_rz(z,b7Y,'class',5,e,s,gg)
_(l3Y,b7Y)
_(o2Y,l3Y)
_(c1Y,o2Y)
var o8Y=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(c1Y,o8Y)
var x9Y=_n('view')
_rz(z,x9Y,'class',8,e,s,gg)
var o0Y=_oz(z,9,e,s,gg)
_(x9Y,o0Y)
_(c1Y,x9Y)
var fAZ=_mz(z,'view',['bind:tap',10,'class',1,'data-failinfo',2],[],e,s,gg)
var cBZ=_n('view')
_rz(z,cBZ,'class',13,e,s,gg)
var hCZ=_n('view')
_rz(z,hCZ,'class',14,e,s,gg)
var oDZ=_oz(z,15,e,s,gg)
_(hCZ,oDZ)
_(cBZ,hCZ)
_(fAZ,cBZ)
_(c1Y,fAZ)
_(r,c1Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/fail-common/index.wxml'] = [$gwx11_XC_26, './pages/video_channel/interact-task/components/fail-common/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/fail-common/index.wxml'] = $gwx11_XC_26( './pages/video_channel/interact-task/components/fail-common/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/fail-common/index.wxss'] = setCssToHead([".",[1],"fail-container{position:relative;background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/169274/9/22241/25668/61692781E755e3640/c310de49fdacc442.png);background-repeat:no-repeat;background-size:100% 100%;margin-bottom:",[0,63],";width:",[0,566],";height:",[0,594],";padding-top:",[0,78],";box-sizing:border-box}\n.",[1],"fail-container .",[1],"title{height:",[0,48],";line-height:",[0,48],";text-align:center}\n.",[1],"fail-container .",[1],"title .",[1],"text{position:relative;background-image:linear-gradient(90deg,#b46c33,#ffc16f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:",[0,36],";font-family:PingFangSC;font-weight:500;color:transparent}\n.",[1],"fail-container .",[1],"title .",[1],"text .",[1],"left,.",[1],"fail-container .",[1],"title .",[1],"text .",[1],"right{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);width:",[0,6],";height:",[0,6],";background-color:#ffa20a;border-radius:50%}\n.",[1],"fail-container .",[1],"title .",[1],"text .",[1],"left{left:",[0,80],"}\n.",[1],"fail-container .",[1],"title .",[1],"text .",[1],"right{right:",[0,80],"}\n.",[1],"fail-container .",[1],"img{width:",[0,196],";height:",[0,198],";display:block;margin:",[0,39]," auto ",[0,32],"}\n.",[1],"fail-container .",[1],"btn{margin:",[0,47]," auto 0;width:",[0,386],";height:",[0,70],";background:radial-gradient(circle at 50% 118.31%,rgba(255,228,146,.5) 0,rgba(255,242,202,.5) 100%);border-radius:",[0,35],";box-shadow:inset 0 ",[0,1]," ",[0,7]," 0 rgba(255,252,245,.6)}\n.",[1],"fail-container .",[1],"btn .",[1],"shadow{width:",[0,386],";height:",[0,75],";line-height:",[0,70],";text-align:center;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,37],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"fail-container .",[1],"btn .",[1],"shadow .",[1],"text{font-size:",[0,34],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n.",[1],"fail-container .",[1],"desc{margin-bottom:",[0,13],";text-align:center;font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#ae512d}\n",],undefined,{path:"./pages/video_channel/interact-task/components/fail-common/index.wxss"});
}$gwx11_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_27 || [];
function gz$gwx11_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'red-envelopes'])
Z([3,'right-top-price'])
Z([3,''])
Z(z[2])
Z([3,'img'])
Z([3,'false'])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/206834/27/5184/15061/6166ca10Ea68b5556/dd97827d17fca1cf.png'])
Z([3,'left-bottom-red-envelopes'])
Z(z[2])
Z(z[2])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/216694/6/215/8659/6166ca10Ec7393cbc/94e74f5867c57e14.png'])
Z([3,'right-bottom-price'])
Z(z[2])
Z(z[2])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/209313/24/5094/10760/6166ca10E4cb91c92/9484345997dc1b05.png'])
Z([a,[3,'container '],[[2,'?:'],[[6],[[7],[3,'dataInfo']],[3,'exchangeStatus']],[1,'open'],[1,'close']]])
Z([[2,'!'],[[6],[[7],[3,'dataInfo']],[3,'noData']]])
Z([3,'my-price'])
Z(z[2])
Z(z[2])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/201702/4/11166/1674/6166ca10E38526471/59534afa3a2bd879.png'])
Z([3,'title'])
Z([3,'我的直播币'])
Z([3,'price'])
Z([a,[[6],[[7],[3,'dataInfo']],[3,'videoCoin']]])
Z([3,'bottom-icon'])
Z([3,'my-envelopes'])
Z(z[31])
Z([3,'可兑换红包'])
Z([3,'onClickExplain'])
Z([3,'icon'])
Z(z[2])
Z(z[2])
Z(z[4])
Z(z[5])
Z(z[6])
Z([3,'https://img10.360buyimg.com/imagetools/jfs/t1/202754/11/11020/814/6166d3e2Ee71e2ae2/fdb568506f98dbd3.png'])
Z([3,'explain'])
Z([[2,'!'],[[7],[3,'explainVisible']]])
Z([3,'content'])
Z([3,'top-left'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'dataInfo']],[3,'tips']]])
Z([3,'my-money'])
Z([3,'money'])
Z([a,[[6],[[7],[3,'dataInfo']],[3,'hb']]])
Z([3,'company'])
Z([3,'元'])
Z([3,'btn'])
Z([[6],[[7],[3,'dataInfo']],[3,'exchangeStatus']])
Z([3,'onClickExchangeOpen'])
Z(z[49])
Z(z[51])
Z([3,'立即'])
Z(z[51])
Z([3,'兑换'])
Z([3,'onClickExchangeClose'])
Z(z[49])
Z(z[51])
Z([a,[[6],[[7],[3,'dataInfo']],[3,'exchangeDate']]])
Z(z[51])
Z([3,'开启兑奖'])
Z([3,'no-data'])
Z(z[51])
Z([3,'奖品跑丢了，稍后来看看'])
Z([3,'true'])
Z([3,'bottom'])
Z([[7],[3,'exchangeCenterShow']])
Z(z[77])
Z([3,'onCloseExchangeCenter'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_27=true;
var x=['./pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_27_1()
var oFZ=_n('view')
_rz(z,oFZ,'class',0,e,s,gg)
var lGZ=_n('view')
_rz(z,lGZ,'class',1,e,s,gg)
var aHZ=_mz(z,'image',['binderror',2,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(lGZ,aHZ)
_(oFZ,lGZ)
var tIZ=_n('view')
_rz(z,tIZ,'class',8,e,s,gg)
var eJZ=_mz(z,'image',['binderror',9,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(tIZ,eJZ)
_(oFZ,tIZ)
var bKZ=_n('view')
_rz(z,bKZ,'class',15,e,s,gg)
var oLZ=_mz(z,'image',['binderror',16,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(bKZ,oLZ)
_(oFZ,bKZ)
var xMZ=_n('view')
_rz(z,xMZ,'class',22,e,s,gg)
var oNZ=_v()
_(xMZ,oNZ)
if(_oz(z,23,e,s,gg)){oNZ.wxVkey=1
var fOZ=_n('view')
var cPZ=_n('view')
_rz(z,cPZ,'class',24,e,s,gg)
var hQZ=_mz(z,'image',['binderror',25,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(cPZ,hQZ)
var oRZ=_n('text')
_rz(z,oRZ,'class',31,e,s,gg)
var cSZ=_oz(z,32,e,s,gg)
_(oRZ,cSZ)
_(cPZ,oRZ)
var oTZ=_n('text')
_rz(z,oTZ,'class',33,e,s,gg)
var lUZ=_oz(z,34,e,s,gg)
_(oTZ,lUZ)
_(cPZ,oTZ)
var aVZ=_n('view')
_rz(z,aVZ,'class',35,e,s,gg)
_(cPZ,aVZ)
_(fOZ,cPZ)
_(oNZ,fOZ)
var tWZ=_n('view')
var eXZ=_n('view')
_rz(z,eXZ,'class',36,e,s,gg)
var bYZ=_n('view')
_rz(z,bYZ,'class',37,e,s,gg)
var oZZ=_oz(z,38,e,s,gg)
_(bYZ,oZZ)
_(eXZ,bYZ)
var x1Z=_mz(z,'view',['bind:tap',39,'class',1],[],e,s,gg)
var o2Z=_mz(z,'image',['binderror',41,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(x1Z,o2Z)
_(eXZ,x1Z)
var f3Z=_mz(z,'view',['class',47,'hidden',1],[],e,s,gg)
var c4Z=_n('view')
_rz(z,c4Z,'class',49,e,s,gg)
var h5Z=_n('view')
_rz(z,h5Z,'class',50,e,s,gg)
_(c4Z,h5Z)
var o6Z=_n('view')
_rz(z,o6Z,'class',51,e,s,gg)
var c7Z=_oz(z,52,e,s,gg)
_(o6Z,c7Z)
_(c4Z,o6Z)
_(f3Z,c4Z)
_(eXZ,f3Z)
_(tWZ,eXZ)
_(oNZ,tWZ)
var o8Z=_n('view')
var l9Z=_n('view')
_rz(z,l9Z,'class',53,e,s,gg)
var a0Z=_n('text')
_rz(z,a0Z,'class',54,e,s,gg)
var tA1=_oz(z,55,e,s,gg)
_(a0Z,tA1)
_(l9Z,a0Z)
var eB1=_n('text')
_rz(z,eB1,'class',56,e,s,gg)
var bC1=_oz(z,57,e,s,gg)
_(eB1,bC1)
_(l9Z,eB1)
_(o8Z,l9Z)
_(oNZ,o8Z)
var oD1=_n('view')
var xE1=_n('view')
_rz(z,xE1,'class',58,e,s,gg)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,59,e,s,gg)){oF1.wxVkey=1
var fG1=_mz(z,'view',['bind:tap',60,'class',1],[],e,s,gg)
var cH1=_n('text')
_rz(z,cH1,'class',62,e,s,gg)
var hI1=_oz(z,63,e,s,gg)
_(cH1,hI1)
_(fG1,cH1)
var oJ1=_n('text')
_rz(z,oJ1,'class',64,e,s,gg)
var cK1=_oz(z,65,e,s,gg)
_(oJ1,cK1)
_(fG1,oJ1)
_(oF1,fG1)
}
else{oF1.wxVkey=2
var oL1=_mz(z,'view',['bind:tap',66,'class',1],[],e,s,gg)
var lM1=_n('text')
_rz(z,lM1,'class',68,e,s,gg)
var aN1=_oz(z,69,e,s,gg)
_(lM1,aN1)
_(oL1,lM1)
var tO1=_n('text')
_rz(z,tO1,'class',70,e,s,gg)
var eP1=_oz(z,71,e,s,gg)
_(tO1,eP1)
_(oL1,tO1)
_(oF1,oL1)
}
oF1.wxXCkey=1
_(oD1,xE1)
_(oNZ,oD1)
}
else{oNZ.wxVkey=2
var bQ1=_n('view')
_rz(z,bQ1,'class',72,e,s,gg)
var oR1=_n('text')
_rz(z,oR1,'class',73,e,s,gg)
var xS1=_oz(z,74,e,s,gg)
_(oR1,xS1)
_(bQ1,oR1)
_(oNZ,bQ1)
}
oNZ.wxXCkey=1
_(oFZ,xMZ)
_(r,oFZ)
var oT1=_mz(z,'popup',['noClose',75,'positionType',1,'show',2],[],e,s,gg)
var fU1=_v()
_(oT1,fU1)
if(_oz(z,78,e,s,gg)){fU1.wxVkey=1
var cV1=_n('exchange-center')
_rz(z,cV1,'bindclose',79,e,s,gg)
_(fU1,cV1)
}
fU1.wxXCkey=1
fU1.wxXCkey=3
_(r,oT1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'] = [$gwx11_XC_27, './pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml'] = $gwx11_XC_27( './pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxss'] = setCssToHead([".",[1],"red-envelopes{padding-top:",[0,50],";width:100%;display:block;position:relative}\n.",[1],"red-envelopes .",[1],"right-top-price{position:absolute;z-index:1;width:",[0,103],";height:",[0,112],";top:",[0,40],";right:",[0,140],"}\n.",[1],"red-envelopes .",[1],"right-top-price .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"red-envelopes .",[1],"left-bottom-red-envelopes{position:absolute;z-index:1;width:",[0,77],";height:",[0,80],";left:",[0,120],";bottom:0}\n.",[1],"red-envelopes .",[1],"left-bottom-red-envelopes .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"red-envelopes .",[1],"right-bottom-price{position:absolute;z-index:1;width:",[0,100],";height:",[0,98],";right:",[0,106],";bottom:",[0,-30],"}\n.",[1],"red-envelopes .",[1],"right-bottom-price .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"red-envelopes .",[1],"container{width:",[0,472],";height:",[0,450],";margin:0 auto;background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/209535/13/5046/84168/6166ca10E813f10b5/17a9b2b02730f64b.png);background-size:",[0,472]," ",[0,450],";background-position:bottom;background-repeat:no-repeat;padding:",[0,50],";box-sizing:border-box;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"red-envelopes .",[1],"container,.",[1],"red-envelopes .",[1],"container .",[1],"my-price{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-price{margin:",[0,50]," auto 0;height:",[0,40],";background:hsla(0,0%,100%,.9);border-radius:",[0,19],";position:relative;padding-left:",[0,10],";padding-right:",[0,20],";-webkit-justify-content:center;justify-content:center}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-price .",[1],"img{width:",[0,28],";height:",[0,28],"}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-price .",[1],"title{margin-left:",[0,7],";font-size:",[0,20],";font-family:PingFangSC;font-weight:300;color:#4a4a4a}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-price .",[1],"price{margin-left:",[0,2],";font-size:",[0,22],";font-family:PingFangSC;font-weight:600;color:#ae512d}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-price .",[1],"bottom-icon{position:absolute;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%);bottom:",[0,-6],";width:0;height:0;border-left:",[0,6]," solid transparent;border-right:",[0,6]," solid transparent;border-top:",[0,7]," solid hsla(0,0%,100%,.9)}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes{margin:",[0,10]," auto 0;position:relative;height:",[0,50],";line-height:",[0,50],";text-align:center}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"title{font-size:",[0,30],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"icon{position:absolute;width:",[0,24],";height:",[0,24],";top:",[0,4],";right:",[0,-30],"}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"icon .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"explain{position:absolute;width:",[0,226],";right:",[0,-240],";top:",[0,24],"}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"explain .",[1],"content{position:absolute;top:",[0,15],";left:0;width:100%;line-height:",[0,22],";box-sizing:border-box;background:linear-gradient(180deg,#fff,#ffe5d4);border-radius:",[0,16],";padding:",[0,12]," ",[0,22],"}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"explain .",[1],"content .",[1],"text{font-size:",[0,18],";font-family:PingFangSC;font-weight:400;color:#1a191a;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-envelopes .",[1],"explain .",[1],"content .",[1],"top-left{position:absolute;top:",[0,-20],";left:",[0,20],";width:0;height:0;border-right:",[0,18]," solid transparent;border-bottom:",[0,24]," solid hsla(0,0%,100%,.95);background:linear-gradient(180deg,#fff,#ffe5d4)}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-money{margin:",[0,10]," auto 0;height:",[0,60],";line-height:",[0,60],";background-image:linear-gradient(130deg,#fff3da,#ffebb0);-webkit-background-clip:text;-webkit-text-fill-color:transparent}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-money .",[1],"money{font-size:",[0,64],";font-family:PingFangSC;font-weight:600;color:#f5be23}\n.",[1],"red-envelopes .",[1],"container .",[1],"my-money .",[1],"company{font-size:",[0,36],";font-family:PingFangSC;font-weight:600;color:#f5be23}\n.",[1],"red-envelopes .",[1],"container .",[1],"btn{margin-top:",[0,46],";height:",[0,56],"}\n.",[1],"red-envelopes .",[1],"container .",[1],"btn .",[1],"content{height:",[0,68],";line-height:",[0,34],";-webkit-line-clamp:2;background-image:linear-gradient(135deg,#e03000,#a20808);-webkit-background-clip:text;-webkit-text-fill-color:transparent}\n.",[1],"red-envelopes .",[1],"container .",[1],"btn .",[1],"content .",[1],"text{display:block;text-align:center;color:#900;font-size:",[0,28],";font-family:PingFangSC;font-weight:600}\n.",[1],"red-envelopes .",[1],"container .",[1],"no-data{height:100%;width:100%;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"red-envelopes .",[1],"container .",[1],"no-data .",[1],"text{font-size:",[0,30],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"red-envelopes .",[1],"container.",[1],"close{background-image:url(https://img12.360buyimg.com/imagetools/jfs/t1/202870/26/13768/71984/61812878Ecbd1c675/21562f52ab96dd65.png);background-size:",[0,443]," ",[0,440],"}\n.",[1],"red-envelopes .",[1],"container.",[1],"close .",[1],"btn .",[1],"content{background-image:linear-gradient(0deg,#737373,#737373);-webkit-background-clip:text;-webkit-text-fill-color:transparent}\n.",[1],"red-envelopes .",[1],"container.",[1],"close .",[1],"btn .",[1],"content .",[1],"text{font-size:",[0,20],"}\n",],undefined,{path:"./pages/video_channel/interact-task/components/red-envelopes/red-envelopes.wxss"});
}$gwx11_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_28 || [];
function gz$gwx11_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rule-reward'])
Z([3,'onClickRule'])
Z([3,'rule'])
Z([3,'活动规则'])
Z([3,'onMyRewardClick'])
Z([3,'reward'])
Z([3,'我的奖励'])
Z([3,'true'])
Z([3,'bottom'])
Z([[6],[[7],[3,'popupInfo']],[3,'visible']])
Z(z[9])
Z([3,'onPopupCloseClick'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_28=true;
var x=['./pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_28_1()
var oX1=_n('view')
_rz(z,oX1,'class',0,e,s,gg)
var cY1=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var oZ1=_oz(z,3,e,s,gg)
_(cY1,oZ1)
_(oX1,cY1)
var l11=_mz(z,'view',['bind:tap',4,'class',1],[],e,s,gg)
var a21=_oz(z,6,e,s,gg)
_(l11,a21)
_(oX1,l11)
_(r,oX1)
var t31=_mz(z,'popup',['noClose',7,'positionType',1,'show',2],[],e,s,gg)
var e41=_v()
_(t31,e41)
if(_oz(z,10,e,s,gg)){e41.wxVkey=1
var b51=_n('exchange-history')
_rz(z,b51,'bindclose',11,e,s,gg)
_(e41,b51)
}
e41.wxXCkey=1
e41.wxXCkey=3
_(r,t31)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'] = [$gwx11_XC_28, './pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml'] = $gwx11_XC_28( './pages/video_channel/interact-task/components/rule-reward/rule-reward.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/rule-reward/rule-reward.wxss'] = setCssToHead([".",[1],"rule-reward .",[1],"reward,.",[1],"rule-reward .",[1],"rule{position:fixed;right:0;padding:0 ",[0,16]," 0 ",[0,18],";height:",[0,44],";line-height:",[0,44],";text-align:center;background:rgba(26,25,26,.3);border-radius:",[0,25]," 0 0 ",[0,25],";font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:#fff;z-index:1}\n.",[1],"rule-reward .",[1],"reward.",[1],"rule,.",[1],"rule-reward .",[1],"rule.",[1],"rule{top:",[0,44],"}\n.",[1],"rule-reward .",[1],"reward.",[1],"reward,.",[1],"rule-reward .",[1],"rule.",[1],"reward{top:",[0,104],"}\n",],undefined,{path:"./pages/video_channel/interact-task/components/rule-reward/rule-reward.wxss"});
}$gwx11_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_29 || [];
function gz$gwx11_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'signInfo']],[[6],[[7],[3,'signInfo']],[3,'signTasks']]],[[2,'!='],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']],[1,0]]])
Z([3,'sign-in'])
Z([3,'sign-in-warpper'])
Z([3,'sign-in-container'])
Z([3,'title'])
Z([3,'left-line'])
Z([3,''])
Z(z[6])
Z([3,'img'])
Z([3,'false'])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/201805/24/11248/581/6167e54cEd65ebae4/d580ba32369a865f.png'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'signInfo']],[3,'signTitle']]])
Z([3,'right-line'])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z([3,'content'])
Z([3,'hb-content'])
Z([[6],[[7],[3,'signInfo']],[3,'signTasks']])
Z([3,'itemId'])
Z([[2,'!='],[[6],[[7],[3,'item']],[3,'days']],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']]])
Z([a,[3,'item '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]],[[2,'!='],[[6],[[7],[3,'item']],[3,'days']],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']]]],[1,'action'],[1,'']]])
Z([3,'item-left'])
Z([3,'item-box'])
Z([3,'icon'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'videoCoin']]])
Z([3,'bottm'])
Z(z[12])
Z([a,[3,'第'],[[6],[[7],[3,'item']],[3,'days']],[3,'天']])
Z([3,'item-right'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'days']],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']]])
Z([3,'item last-child'])
Z([3,'item-text'])
Z([3,'无门槛红包'])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/155809/11/20985/17026/616e9de0E92eda5a4/6c70de6150c8e814.png'])
Z(z[32])
Z(z[12])
Z([a,z[34][1],z[34][2],z[34][3]])
Z([3,'exct'])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'https://img13.360buyimg.com/imagetools/jfs/t1/203266/30/11894/1625/616eb539E39d9f2b1/44e8f6da78923c1b.png'])
Z(z[12])
Z([a,[3,'连续签到'],[[6],[[6],[[7],[3,'signInfo']],[3,'signTasks']],[3,'length']],[3,'天，额外送你1个无门槛红包，先到先得哦']])
Z([3,'handleSign'])
Z([a,[3,'btn '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'signInfo']],[3,'todaySignStatus']],[1,2]],[1,'disabled'],[1,'']]])
Z([[7],[3,'signInfo']])
Z([3,'shadow'])
Z([a,[3,'\n                        '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'signInfo']],[3,'todaySignStatus']],[1,2]],[1,'今日已签，明日再来'],[1,'立即签到']],[3,'\n                    ']])
Z([3,'bottom-img'])
Z([3,'left'])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/206125/14/11859/1373/616e8932E4bc35fe4/54ee45ab10cbfe35.png'])
Z([3,'right'])
Z(z[6])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[70])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_29=true;
var x=['./pages/video_channel/interact-task/components/sign-in/sign-in.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_29_1()
var x71=_v()
_(r,x71)
if(_oz(z,0,e,s,gg)){x71.wxVkey=1
var o81=_n('view')
_rz(z,o81,'class',1,e,s,gg)
var f91=_n('view')
_rz(z,f91,'class',2,e,s,gg)
var c01=_n('view')
_rz(z,c01,'class',3,e,s,gg)
var hA2=_n('view')
_rz(z,hA2,'class',4,e,s,gg)
var oB2=_n('view')
_rz(z,oB2,'class',5,e,s,gg)
var cC2=_mz(z,'image',['binderror',6,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(oB2,cC2)
_(hA2,oB2)
var oD2=_n('view')
_rz(z,oD2,'class',12,e,s,gg)
var lE2=_oz(z,13,e,s,gg)
_(oD2,lE2)
_(hA2,oD2)
var aF2=_n('view')
_rz(z,aF2,'class',14,e,s,gg)
var tG2=_mz(z,'image',['binderror',15,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(aF2,tG2)
_(hA2,aF2)
_(c01,hA2)
var eH2=_n('view')
_rz(z,eH2,'class',21,e,s,gg)
var bI2=_n('view')
_rz(z,bI2,'class',22,e,s,gg)
var oJ2=_v()
_(bI2,oJ2)
var xK2=function(fM2,oL2,cN2,gg){
var oP2=_n('view')
var cQ2=_v()
_(oP2,cQ2)
if(_oz(z,25,fM2,oL2,gg)){cQ2.wxVkey=1
var lS2=_n('view')
_rz(z,lS2,'class',26,fM2,oL2,gg)
var aT2=_n('view')
_rz(z,aT2,'class',27,fM2,oL2,gg)
var tU2=_n('view')
_rz(z,tU2,'class',28,fM2,oL2,gg)
var eV2=_n('view')
_rz(z,eV2,'class',29,fM2,oL2,gg)
_(tU2,eV2)
var bW2=_n('view')
_rz(z,bW2,'class',30,fM2,oL2,gg)
var oX2=_oz(z,31,fM2,oL2,gg)
_(bW2,oX2)
_(tU2,bW2)
_(aT2,tU2)
var xY2=_n('view')
_rz(z,xY2,'class',32,fM2,oL2,gg)
var oZ2=_n('text')
_rz(z,oZ2,'class',33,fM2,oL2,gg)
var f12=_oz(z,34,fM2,oL2,gg)
_(oZ2,f12)
_(xY2,oZ2)
_(aT2,xY2)
_(lS2,aT2)
var c22=_n('view')
_rz(z,c22,'class',35,fM2,oL2,gg)
_(lS2,c22)
_(cQ2,lS2)
}
var oR2=_v()
_(oP2,oR2)
if(_oz(z,36,fM2,oL2,gg)){oR2.wxVkey=1
var h32=_n('view')
_rz(z,h32,'class',37,fM2,oL2,gg)
var o42=_n('view')
_rz(z,o42,'class',38,fM2,oL2,gg)
var c52=_oz(z,39,fM2,oL2,gg)
_(o42,c52)
_(h32,o42)
var o62=_mz(z,'image',['binderror',40,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],fM2,oL2,gg)
_(h32,o62)
var l72=_n('view')
_rz(z,l72,'class',46,fM2,oL2,gg)
var a82=_n('text')
_rz(z,a82,'class',47,fM2,oL2,gg)
var t92=_oz(z,48,fM2,oL2,gg)
_(a82,t92)
_(l72,a82)
_(h32,l72)
_(oR2,h32)
}
cQ2.wxXCkey=1
oR2.wxXCkey=1
_(cN2,oP2)
return cN2
}
oJ2.wxXCkey=2
_2z(z,23,xK2,e,s,gg,oJ2,'item','index','itemId')
_(eH2,bI2)
var e02=_n('view')
_rz(z,e02,'class',49,e,s,gg)
var bA3=_mz(z,'image',['binderror',50,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(e02,bA3)
var oB3=_n('text')
_rz(z,oB3,'class',56,e,s,gg)
var xC3=_oz(z,57,e,s,gg)
_(oB3,xC3)
_(e02,oB3)
_(eH2,e02)
var oD3=_mz(z,'view',['catchtap',58,'class',1,'data-signinfo',2],[],e,s,gg)
var fE3=_n('view')
_rz(z,fE3,'class',61,e,s,gg)
var cF3=_oz(z,62,e,s,gg)
_(fE3,cF3)
_(oD3,fE3)
_(eH2,oD3)
_(c01,eH2)
_(f91,c01)
_(o81,f91)
var hG3=_n('view')
_rz(z,hG3,'class',63,e,s,gg)
var oH3=_n('view')
_rz(z,oH3,'class',64,e,s,gg)
var cI3=_mz(z,'image',['binderror',65,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(oH3,cI3)
_(hG3,oH3)
var oJ3=_n('view')
_rz(z,oJ3,'class',71,e,s,gg)
var lK3=_mz(z,'image',['binderror',72,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(oJ3,lK3)
_(hG3,oJ3)
_(o81,hG3)
_(x71,o81)
}
x71.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/sign-in/sign-in.wxml'] = [$gwx11_XC_29, './pages/video_channel/interact-task/components/sign-in/sign-in.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/sign-in/sign-in.wxml'] = $gwx11_XC_29( './pages/video_channel/interact-task/components/sign-in/sign-in.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/sign-in/sign-in.wxss'] = setCssToHead([".",[1],"sign-in{position:relative;z-index:1}\n.",[1],"sign-in .",[1],"top-broadcast{position:absolute;left:0;top:",[0,-40],";width:",[0,446],";height:",[0,64],";background:linear-gradient(270deg,rgba(255,170,106,0),rgba(132,10,255,.44));border-radius:",[0,16],";z-index:-1}\n.",[1],"sign-in .",[1],"top-broadcast .",[1],"content{padding-left:",[0,54],";height:",[0,40],";line-height:",[0,40],";position:relative}\n.",[1],"sign-in .",[1],"top-broadcast .",[1],"content .",[1],"img{position:absolute;width:",[0,22],";height:",[0,18],";left:",[0,22],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"sign-in .",[1],"top-broadcast .",[1],"content .",[1],"text{font-size:",[0,18],";font-family:PingFangSC;font-weight:400;color:#fff}\n.",[1],"sign-in .",[1],"sign-in-warpper{display:block;background:linear-gradient(180deg,#fcc7a5,#ffecc9);border-radius:",[0,16],";padding:",[0,6],";margin-bottom:",[0,17],";position:relative}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container{display:block;margin:0 auto;background:linear-gradient(180deg,#fffaef,#ffeebc);border-radius:",[0,16],";padding:",[0,15],";position:relative}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title{margin-top:",[0,5],";height:",[0,70],";line-height:",[0,70],";text-align:center;position:relative}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"text{font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#ae512d}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"left-line,.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"right-line{position:absolute;height:",[0,4],";width:",[0,85],"}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"left-line .",[1],"img,.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"right-line .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"left-line{top:",[0,33],";left:",[0,140],"}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"title .",[1],"right-line{top:",[0,33],";right:",[0,140],";-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content{height:",[0,108],";margin:",[0,8]," auto 0 ",[0,15],";display:-webkit-flex;display:flex;position:relative}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item{display:-webkit-flex;display:flex;position:relative;width:",[0,92],"}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"item-box{position:relative;z-index:1;width:",[0,50],";height:",[0,70],";background:linear-gradient(180deg,#fff2db,#ffd5b9);border-radius:",[0,6],";box-shadow:0 ",[0,2]," ",[0,7]," 0 rgba(186,34,34,.5),inset 0 ",[0,-1]," ",[0,2]," 0 rgba(255,153,100,.5);padding-top:",[0,7],";box-sizing:border-box}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"item-box .",[1],"icon{width:",[0,36],";height:",[0,36],";margin:0 auto;background-image:url(https://img11.360buyimg.com/imagetools/jfs/t1/201702/4/11166/1674/6166ca10E38526471/59534afa3a2bd879.png);background-position:50%;background-size:100% 100%;background-repeat:no-repeat}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"item-box .",[1],"num{text-align:center;line-height:",[0,18],";font-size:",[0,18],";font-family:PingFangSC;font-weight:600;color:#c47451;text-shadow:0 ",[0,1]," ",[0,2]," rgba(195,133,36,.5)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"item-box .",[1],"img{position:absolute;width:",[0,97],";height:",[0,97],";bottom:0;left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"item-right{position:absolute;left:",[0,50],";margin-top:",[0,16],";box-sizing:content-box;width:",[0,42],";height:",[0,20],";background:#ffe4b8}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"bottm{margin:",[0,12]," auto 0 ",[0,-15],";width:",[0,72],";height:",[0,26],";background:#ffe9c7;border-radius:",[0,13],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item .",[1],"bottm .",[1],"text{font-size:",[0,18],";font-family:PingFangSC;font-weight:400;color:#b85c39}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item.",[1],"action .",[1],"icon{background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/207714/15/6071/3261/616e977eEe1b13a97/458e4f7a118bda8e.png)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item.",[1],"action .",[1],"item-right{background:linear-gradient(90deg,#ff2700,#ff9700)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item.",[1],"last-child{position:relative;top:",[0,-62],";left:",[0,-22],";-webkit-flex-direction:column;flex-direction:column}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item.",[1],"last-child .",[1],"img{-webkit-animation:shake .5s linear infinite;animation:shake .5s linear infinite;width:",[0,97],";height:",[0,97],"}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item.",[1],"last-child .",[1],"bottm{margin-top:",[0,9],";margin-left:",[0,12],"}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"hb-content .",[1],"item.",[1],"last-child .",[1],"item-text{width:",[0,122],";height:",[0,37],";line-height:",[0,30],";text-align:center;background-image:url(https://img10.360buyimg.com/imagetools/jfs/t1/197238/4/13891/2913/616eb36cE18923ea7/fddab40b65187b1e.png);background-position:50%;background-size:100% 100%;background-repeat:no-repeat;font-size:",[0,20],";font-family:PingFangSC;font-weight:400;color:#c22900}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"exct{margin:",[0,37]," auto 0;width:",[0,600],";height:",[0,38],";background:linear-gradient(0deg,#ffdaae,#fffad6);border-radius:",[0,21],";display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"exct .",[1],"img{margin-top:",[0,4],";margin-right:",[0,10],";width:",[0,25],";height:",[0,34],"}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"exct .",[1],"text{font-size:",[0,22],";font-family:PingFangSC;font-weight:500;color:rgba(174,81,45,.8)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"btn{margin:",[0,20]," auto;height:",[0,70],";width:",[0,434],";background:radial-gradient(circle at 50% 100%,rgba(255,222,124,.35) 0,rgba(255,235,172,.5) 100%);border-radius:",[0,36],";box-shadow:inset 0 ",[0,1]," ",[0,6]," 0 rgba(255,248,235,.6)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"btn .",[1],"shadow{width:100%;height:",[0,75],";line-height:",[0,70],";text-align:center;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,39],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6);font-size:",[0,34],";font-family:PingFangSC;font-weight:600;color:#fff9e6;text-shadow:0 0 ",[0,2]," rgba(251,42,12,.2)}\n.",[1],"sign-in .",[1],"sign-in-warpper .",[1],"sign-in-container .",[1],"content .",[1],"disabled{opacity:.6}\n.",[1],"sign-in .",[1],"bottom-img{position:absolute;width:100%;height:0;bottom:0;left:0;z-index:1}\n.",[1],"sign-in .",[1],"bottom-img .",[1],"left,.",[1],"sign-in .",[1],"bottom-img .",[1],"right{position:absolute;top:",[0,-19],";width:",[0,13],";height:",[0,58],"}\n.",[1],"sign-in .",[1],"bottom-img .",[1],"left .",[1],"img,.",[1],"sign-in .",[1],"bottom-img .",[1],"right .",[1],"img{width:100%;height:100%}\n.",[1],"sign-in .",[1],"bottom-img .",[1],"left{left:",[0,22],"}\n.",[1],"sign-in .",[1],"bottom-img .",[1],"right{right:",[0,22],"}\n@-webkit-keyframes shake{25%{-webkit-transform:rotate(7deg);transform:rotate(7deg)}\n75%{-webkit-transform:rotate(-7deg);transform:rotate(-7deg)}\n50%,to{-webkit-transform:rotate(0);transform:rotate(0)}\n}@keyframes shake{25%{-webkit-transform:rotate(7deg);transform:rotate(7deg)}\n75%{-webkit-transform:rotate(-7deg);transform:rotate(-7deg)}\n50%,to{-webkit-transform:rotate(0);transform:rotate(0)}\n}",],undefined,{path:"./pages/video_channel/interact-task/components/sign-in/sign-in.wxss"});
}$gwx11_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_30 || [];
function gz$gwx11_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'task-warpper'])
Z([3,'task-container'])
Z([3,'title'])
Z([3,'left-line'])
Z([3,''])
Z(z[4])
Z([3,'img'])
Z([3,'false'])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'https://img14.360buyimg.com/imagetools/jfs/t1/201805/24/11248/581/6167e54cEd65ebae4/d580ba32369a865f.png'])
Z([3,'text'])
Z([3,'做任务领直播币'])
Z([3,'right-line'])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([3,'content'])
Z([[2,'!'],[[7],[3,'noData']]])
Z([3,'list'])
Z([3,'item'])
Z([[7],[3,'dataInfo']])
Z([3,'index'])
Z(z[22])
Z([3,'image'])
Z([[6],[[7],[3,'item']],[3,'taskIcon']])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[27])
Z([[6],[[7],[3,'item']],[3,'videoId']])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/208926/3/5199/5010/6167ecf0E8b49e0a1/f98972ada2c9deec.png'])
Z([[6],[[7],[3,'item']],[3,'jumpUrl']])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'https://img12.360buyimg.com/imagetools/jfs/t1/208444/15/5225/5797/6167ecf0Ed6d310f3/97054a13786f2add.png'])
Z([3,'item-content'])
Z([3,'title-content'])
Z([3,'title1'])
Z(z[10])
Z([a,[[6],[[7],[3,'item']],[3,'taskName']],[3,'（'],[[6],[[7],[3,'item']],[3,'process']],[3,'）']])
Z([3,'title2'])
Z([3,'flex'])
Z([3,'left'])
Z(z[10])
Z([a,[[6],[[7],[3,'item']],[3,'itemName']]])
Z([3,'right'])
Z(z[10])
Z([a,[3,'得'],[[6],[[7],[3,'item']],[3,'quantity']]])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/201702/4/11166/1674/6166ca10E38526471/59534afa3a2bd879.png'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'taskStatus']],[1,1]])
Z([3,'onOkTaskClick'])
Z([3,'over-btn'])
Z([[7],[3,'item']])
Z([3,'shadow'])
Z(z[10])
Z([3,'已完成'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'taskStatus']],[1,0]])
Z([3,'onDoTaskClick'])
Z([3,'btn'])
Z(z[70])
Z(z[34])
Z(z[71])
Z(z[10])
Z([3,'去观看'])
Z(z[41])
Z(z[71])
Z(z[10])
Z([3,'去逛逛'])
Z([3,'no-data'])
Z(z[10])
Z([3,'活动太火爆，请稍后尝试'])
Z([[6],[[7],[3,'toastInfo']],[3,'visible']])
Z([3,'toast-content'])
Z(z[2])
Z([a,[[6],[[7],[3,'toastInfo']],[3,'title']]])
Z(z[19])
Z([3,'num'])
Z([a,[[6],[[7],[3,'toastInfo']],[3,'num']]])
Z([3,'icon'])
Z(z[4])
Z(z[4])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[66])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_30=true;
var x=['./pages/video_channel/interact-task/components/task/task.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_30_1()
var tM3=_n('view')
_rz(z,tM3,'class',0,e,s,gg)
var eN3=_n('view')
_rz(z,eN3,'class',1,e,s,gg)
var bO3=_n('view')
_rz(z,bO3,'class',2,e,s,gg)
var oP3=_n('view')
_rz(z,oP3,'class',3,e,s,gg)
var xQ3=_mz(z,'image',['binderror',4,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(oP3,xQ3)
_(bO3,oP3)
var oR3=_n('view')
_rz(z,oR3,'class',10,e,s,gg)
var fS3=_oz(z,11,e,s,gg)
_(oR3,fS3)
_(bO3,oR3)
var cT3=_n('view')
_rz(z,cT3,'class',12,e,s,gg)
var hU3=_mz(z,'image',['binderror',13,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(cT3,hU3)
_(bO3,cT3)
_(eN3,bO3)
var oV3=_n('view')
_rz(z,oV3,'class',19,e,s,gg)
var cW3=_v()
_(oV3,cW3)
if(_oz(z,20,e,s,gg)){cW3.wxVkey=1
var oX3=_n('view')
_rz(z,oX3,'class',21,e,s,gg)
var lY3=_v()
_(oX3,lY3)
var aZ3=function(e23,t13,b33,gg){
var x53=_n('view')
_rz(z,x53,'class',25,e23,t13,gg)
var c83=_n('view')
_rz(z,c83,'class',26,e23,t13,gg)
var h93=_v()
_(c83,h93)
if(_oz(z,27,e23,t13,gg)){h93.wxVkey=1
var o03=_mz(z,'image',['binderror',28,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e23,t13,gg)
_(h93,o03)
}
else if(_oz(z,34,e23,t13,gg)){h93.wxVkey=2
var cA4=_mz(z,'image',['binderror',35,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e23,t13,gg)
_(h93,cA4)
}
else if(_oz(z,41,e23,t13,gg)){h93.wxVkey=3
var oB4=_mz(z,'image',['binderror',42,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e23,t13,gg)
_(h93,oB4)
}
h93.wxXCkey=1
_(x53,c83)
var lC4=_n('view')
_rz(z,lC4,'class',48,e23,t13,gg)
var aD4=_n('view')
_rz(z,aD4,'class',49,e23,t13,gg)
var tE4=_n('view')
_rz(z,tE4,'class',50,e23,t13,gg)
var eF4=_n('text')
_rz(z,eF4,'class',51,e23,t13,gg)
var bG4=_oz(z,52,e23,t13,gg)
_(eF4,bG4)
_(tE4,eF4)
_(aD4,tE4)
var oH4=_n('view')
_rz(z,oH4,'class',53,e23,t13,gg)
var xI4=_n('view')
_rz(z,xI4,'class',54,e23,t13,gg)
var oJ4=_n('view')
_rz(z,oJ4,'class',55,e23,t13,gg)
var fK4=_n('text')
_rz(z,fK4,'class',56,e23,t13,gg)
var cL4=_oz(z,57,e23,t13,gg)
_(fK4,cL4)
_(oJ4,fK4)
_(xI4,oJ4)
var hM4=_n('view')
_rz(z,hM4,'class',58,e23,t13,gg)
var oN4=_n('text')
_rz(z,oN4,'class',59,e23,t13,gg)
var cO4=_oz(z,60,e23,t13,gg)
_(oN4,cO4)
_(hM4,oN4)
var oP4=_mz(z,'image',['binderror',61,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e23,t13,gg)
_(hM4,oP4)
_(xI4,hM4)
_(oH4,xI4)
_(aD4,oH4)
_(lC4,aD4)
_(x53,lC4)
var o63=_v()
_(x53,o63)
if(_oz(z,67,e23,t13,gg)){o63.wxVkey=1
var lQ4=_mz(z,'view',['bind:tap',68,'class',1,'data-item',2],[],e23,t13,gg)
var aR4=_n('view')
_rz(z,aR4,'class',71,e23,t13,gg)
var tS4=_n('view')
_rz(z,tS4,'class',72,e23,t13,gg)
var eT4=_oz(z,73,e23,t13,gg)
_(tS4,eT4)
_(aR4,tS4)
_(lQ4,aR4)
_(o63,lQ4)
}
var f73=_v()
_(x53,f73)
if(_oz(z,74,e23,t13,gg)){f73.wxVkey=1
var bU4=_mz(z,'view',['bind:tap',75,'class',1,'data-item',2],[],e23,t13,gg)
var oV4=_v()
_(bU4,oV4)
if(_oz(z,78,e23,t13,gg)){oV4.wxVkey=1
var oX4=_n('view')
_rz(z,oX4,'class',79,e23,t13,gg)
var fY4=_n('view')
_rz(z,fY4,'class',80,e23,t13,gg)
var cZ4=_oz(z,81,e23,t13,gg)
_(fY4,cZ4)
_(oX4,fY4)
_(oV4,oX4)
}
var xW4=_v()
_(bU4,xW4)
if(_oz(z,82,e23,t13,gg)){xW4.wxVkey=1
var h14=_n('view')
_rz(z,h14,'class',83,e23,t13,gg)
var o24=_n('view')
_rz(z,o24,'class',84,e23,t13,gg)
var c34=_oz(z,85,e23,t13,gg)
_(o24,c34)
_(h14,o24)
_(xW4,h14)
}
oV4.wxXCkey=1
xW4.wxXCkey=1
_(f73,bU4)
}
o63.wxXCkey=1
f73.wxXCkey=1
_(b33,x53)
return b33
}
lY3.wxXCkey=2
_2z(z,23,aZ3,e,s,gg,lY3,'item','index','index')
_(cW3,oX3)
}
else{cW3.wxVkey=2
var o44=_n('view')
_rz(z,o44,'class',86,e,s,gg)
var l54=_n('text')
_rz(z,l54,'class',87,e,s,gg)
var a64=_oz(z,88,e,s,gg)
_(l54,a64)
_(o44,l54)
_(cW3,o44)
}
cW3.wxXCkey=1
_(eN3,oV3)
_(tM3,eN3)
_(r,tM3)
var t74=_n('toast')
_rz(z,t74,'visible',89,e,s,gg)
var e84=_n('view')
_rz(z,e84,'class',90,e,s,gg)
var b94=_n('view')
_rz(z,b94,'class',91,e,s,gg)
var o04=_oz(z,92,e,s,gg)
_(b94,o04)
_(e84,b94)
var xA5=_n('view')
_rz(z,xA5,'class',93,e,s,gg)
var oB5=_n('view')
_rz(z,oB5,'class',94,e,s,gg)
var fC5=_oz(z,95,e,s,gg)
_(oB5,fC5)
_(xA5,oB5)
var cD5=_n('view')
_rz(z,cD5,'class',96,e,s,gg)
var hE5=_mz(z,'image',['binderror',97,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(cD5,hE5)
_(xA5,cD5)
_(e84,xA5)
_(t74,e84)
_(r,t74)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/components/task/task.wxml'] = [$gwx11_XC_30, './pages/video_channel/interact-task/components/task/task.wxml'];else __wxAppCode__['pages/video_channel/interact-task/components/task/task.wxml'] = $gwx11_XC_30( './pages/video_channel/interact-task/components/task/task.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/components/task/task.wxss'] = setCssToHead([".",[1],"task-warpper{display:block;background:linear-gradient(180deg,#fcc7a5,#ffecc9);border-radius:",[0,16],";padding:",[0,6],"}\n.",[1],"task-warpper .",[1],"task-container{display:block;margin:0 auto;min-height:",[0,430],";background:linear-gradient(180deg,#fffaef,#ffeebc);border-radius:",[0,16],";padding:",[0,15],"}\n.",[1],"task-warpper .",[1],"task-container .",[1],"title{margin-top:",[0,5],";height:",[0,70],";line-height:",[0,70],";text-align:center;position:relative}\n.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"text{font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#ae512d}\n.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"left-line,.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"right-line{position:absolute;height:",[0,4],";width:",[0,85],"}\n.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"left-line .",[1],"img,.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"right-line .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"left-line{top:",[0,33],";left:",[0,140],"}\n.",[1],"task-warpper .",[1],"task-container .",[1],"title .",[1],"right-line{top:",[0,33],";right:",[0,140],";-webkit-transform:rotate(180deg);transform:rotate(180deg)}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item{box-sizing:border-box;background:#fff;border-radius:",[0,8],";padding:",[0,26]," ",[0,180]," ",[0,26]," ",[0,147],";margin-bottom:",[0,16],";position:relative}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"btn,.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"image,.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"over-btn{position:absolute}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"image{width:",[0,90],";height:",[0,90],";left:",[0,26],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"image .",[1],"img{display:block;width:100%;height:100%}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"btn,.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"over-btn{width:",[0,144],";height:",[0,56],";right:",[0,26],";top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);background:radial-gradient(circle at 50% 100%,rgba(255,222,124,.35) 0,rgba(255,235,172,.5) 100%);border-radius:",[0,30],";box-shadow:inset 0 ",[0,1]," ",[0,6]," 0 rgba(255,248,235,.6)}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"btn .",[1],"shadow,.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"over-btn .",[1],"shadow{width:",[0,144],";height:",[0,60],";line-height:",[0,56],";text-align:center;background:linear-gradient(180deg,#ff4816,#f50072);border-radius:",[0,30],";box-shadow:0 ",[0,4]," ",[0,16]," 0 rgba(250,167,155,.6),inset 0 ",[0,-2]," ",[0,10]," 0 hsla(0,0%,100%,.6)}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"btn .",[1],"shadow .",[1],"text,.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"over-btn .",[1],"shadow .",[1],"text{font-size:",[0,24],";font-family:PingFangSC;font-weight:600;color:#fff9e6}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"btn.",[1],"over-btn,.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"over-btn.",[1],"over-btn{opacity:.6}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content{padding:",[0,5]," 0;min-height:",[0,80],";display:table}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content{display:table-cell;vertical-align:middle}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title1{line-height:",[0,40],"}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title1 .",[1],"text{font-size:",[0,28],";font-family:PingFangSC;font-weight:500;color:#1a191a}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title2{margin-top:",[0,6],";display:block;width:",[0,340],";height:",[0,34],";line-height:",[0,34],";overflow:hidden}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title2 .",[1],"text{font-size:",[0,24],";font-family:PingFangSC;font-weight:400;color:#1a191a;vertical-align:top}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title2 .",[1],"flex{display:-webkit-flex;display:flex}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title2 .",[1],"flex .",[1],"left{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title2 .",[1],"flex .",[1],"right{white-space:nowrap;display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"list .",[1],"item .",[1],"item-content .",[1],"title-content .",[1],"title2 .",[1],"flex .",[1],"right .",[1],"img{margin-left:",[0,3],";width:",[0,33],";height:",[0,33],"}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"no-data{height:",[0,300],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center}\n.",[1],"task-warpper .",[1],"task-container .",[1],"content .",[1],"no-data .",[1],"text{background-image:linear-gradient(90deg,#b46c33,#ffc16f);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:",[0,32],";font-family:PingFangSC;font-weight:500;color:#333}\n.",[1],"toast-content{width:",[0,200],"}\n.",[1],"toast-content .",[1],"content,.",[1],"toast-content .",[1],"title{height:",[0,40],";line-height:",[0,40],";text-align:center;font-size:",[0,22],";font-family:PingFangSC;font-weight:400;color:#fff}\n.",[1],"toast-content .",[1],"content{margin-top:",[0,10],";display:inline-block;position:relative;padding-right:",[0,40],";font-size:",[0,25],";font-weight:600}\n.",[1],"toast-content .",[1],"content .",[1],"icon{position:absolute;width:",[0,33],";height:",[0,33],";right:0;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"toast-content .",[1],"content .",[1],"icon .",[1],"img{display:block;width:100%;height:100%}\n",],undefined,{path:"./pages/video_channel/interact-task/components/task/task.wxss"});
}$gwx11_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_31 || [];
function gz$gwx11_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([3,'page-banner'])
Z([3,''])
Z(z[2])
Z([3,'banner'])
Z([3,'false'])
Z([3,'aspectFit|aspectFill|widthFix'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/216972/35/202/250823/6166ca10E394f40cd/fe37c35605893170.png'])
Z([3,'page-container'])
Z([3,'onRedEnvelopesCallback'])
Z([3,'redEnvelopes'])
Z([3,'signIn'])
Z([3,'onTaskCallback'])
Z([3,'task'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[10],[[7],[3,'modal']]])
Z([3,'modal'])
Z([[6],[[7],[3,'errorInfo']],[3,'visible']])
Z([a,[[6],[[7],[3,'errorInfo']],[3,'message']]])
Z([[7],[3,'subsGuider']])
Z([3,'onCloseSignResult'])
Z([[6],[[7],[3,'dialog']],[3,'signDialogShow']])
Z(z[22])
Z(z[21])
Z([3,'signDialog'])
Z([3,'VideoMission'])
Z([[6],[[7],[3,'dialog']],[3,'signData']])
Z([3,'onCloseExchangeSuccess'])
Z([3,'center'])
Z([[7],[3,'popupExchangeSuccessShow']])
Z(z[30])
Z(z[28])
Z([[7],[3,'popupRedPacketInfo']])
Z([3,'onCloseExchangeFail'])
Z(z[29])
Z([[7],[3,'popupExchangeFailShow']])
Z(z[36])
Z(z[34])
Z([[7],[3,'popupFailInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_31=true;
var x=['./pages/video_channel/interact-task/index.wxml','../../../common/toast/toast.wxml','../../../common/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_31_1()
var cG5=e_[x[0]].i
_ai(cG5,x[1],e_,x[0],1,1)
_ai(cG5,x[2],e_,x[0],2,2)
var oH5=_n('view')
_rz(z,oH5,'class',0,e,s,gg)
var lI5=_n('view')
_rz(z,lI5,'class',1,e,s,gg)
var aJ5=_mz(z,'image',['binderror',2,'bindload',1,'class',2,'lazyLoad',3,'mode',4,'src',5],[],e,s,gg)
_(lI5,aJ5)
_(oH5,lI5)
var tK5=_n('rule-reward')
_(oH5,tK5)
var eL5=_n('view')
_rz(z,eL5,'class',8,e,s,gg)
var bM5=_mz(z,'red-envelopes',['bind:callback',9,'id',1],[],e,s,gg)
_(eL5,bM5)
var oN5=_n('sign-in')
_rz(z,oN5,'id',11,e,s,gg)
_(eL5,oN5)
var xO5=_mz(z,'task',['bind:callback',12,'id',1],[],e,s,gg)
_(eL5,xO5)
_(oH5,eL5)
_(r,oH5)
var oP5=_v()
_(r,oP5)
var fQ5=_oz(z,15,e,s,gg)
var cR5=_gd(x[0],fQ5,e_,d_)
if(cR5){
var hS5=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
oP5.wxXCkey=3
cR5(hS5,hS5,oP5,gg)
gg.f=cur_globalf
}
else _w(fQ5,x[0],14,14)
var oT5=_v()
_(r,oT5)
var cU5=_oz(z,17,e,s,gg)
var oV5=_gd(x[0],cU5,e_,d_)
if(oV5){
var lW5=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
oT5.wxXCkey=3
oV5(lW5,lW5,oT5,gg)
gg.f=cur_globalf
}
else _w(cU5,x[0],15,14)
var aX5=_n('custom-toast')
_rz(z,aX5,'visible',18,e,s,gg)
var tY5=_oz(z,19,e,s,gg)
_(aX5,tY5)
_(r,aX5)
var eZ5=_n('subscribe-guider')
_rz(z,eZ5,'props',20,e,s,gg)
_(r,eZ5)
var b15=_mz(z,'popup',['bindclose',21,'show',1],[],e,s,gg)
var o25=_v()
_(b15,o25)
if(_oz(z,23,e,s,gg)){o25.wxVkey=1
var x35=_mz(z,'sign-dialog',['bindclose',24,'id',1,'pageId',2,'signData',3],[],e,s,gg)
_(o25,x35)
}
o25.wxXCkey=1
o25.wxXCkey=3
_(r,b15)
var o45=_mz(z,'popup',['bindclose',28,'positionType',1,'show',2],[],e,s,gg)
var f55=_v()
_(o45,f55)
if(_oz(z,31,e,s,gg)){f55.wxVkey=1
var c65=_mz(z,'exchange-success',['bindclose',32,'redInfo',1],[],e,s,gg)
_(f55,c65)
}
f55.wxXCkey=1
f55.wxXCkey=3
_(r,o45)
var h75=_mz(z,'popup',['bindclose',34,'positionType',1,'show',2],[],e,s,gg)
var o85=_v()
_(h75,o85)
if(_oz(z,37,e,s,gg)){o85.wxVkey=1
var c95=_mz(z,'fail-common',['bindclose',38,'failInfo',1],[],e,s,gg)
_(o85,c95)
}
o85.wxXCkey=1
o85.wxXCkey=3
_(r,h75)
cG5.pop()
cG5.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/interact-task/index.wxml'] = [$gwx11_XC_31, './pages/video_channel/interact-task/index.wxml'];else __wxAppCode__['pages/video_channel/interact-task/index.wxml'] = $gwx11_XC_31( './pages/video_channel/interact-task/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/interact-task/index.wxss'] = setCssToHead([[2,"./common/toast/toast.wxss"],[2,"./pages/video_channel/styles/common.wxss"],".",[1],"page-wrapper{box-sizing:border-box;max-width:",[0,800],"}\n.",[1],"page-wrapper .",[1],"page-banner{position:fixed;left:0;top:0;bottom:0;right:0}\n.",[1],"page-wrapper .",[1],"page-banner .",[1],"banner{display:block;width:100%;height:100%}\n.",[1],"page-wrapper .",[1],"page-container{position:relative;margin:0 auto;padding:0 ",[0,20]," ",[0,25],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/video_channel/interact-task/index.wxss:1:493)",{path:"./pages/video_channel/interact-task/index.wxss"});
}$gwx11_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_32 || [];
function gz$gwx11_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([3,'page-container'])
Z([3,'page-title-wrap'])
Z([3,'user-icon'])
Z([[2,'||'],[[6],[[7],[3,'groupData']],[3,'pictureUrl']],[[7],[3,'groupDefaultIcon']]])
Z([3,'page-title'])
Z([3,'yellow-txt ellipse'])
Z([a,[3,'“'],[[6],[[7],[3,'groupData']],[3,'nickname']],[3,'”']])
Z([3,'直播专属微信群欢迎你'])
Z([3,'benefit-title ellipse'])
Z([a,[[2,'||'],[[6],[[7],[3,'groupData']],[3,'title']],[1,'入群提前赢直播福利']]])
Z([3,'qr-code'])
Z([3,'img'])
Z([3,'true'])
Z([[6],[[7],[3,'groupData']],[3,'qrcode']])
Z([3,'qr-code-desc'])
Z([a,[[7],[3,'sCanTxt']]])
Z([[6],[[7],[3,'groupData']],[3,'groupBenefit']])
Z([3,'benefit-wrap'])
Z([[7],[3,'groupBenefitArr']])
Z([[7],[3,'item']])
Z([3,'benefit-item ellipse'])
Z([3,'benefit-icon'])
Z([3,'https://img11.360buyimg.com/imagetools/jfs/t1/212863/4/228/1343/6166c216E40fde638/08ba35b9016ab7e4.png'])
Z([3,'benefit-txt ellipse'])
Z([a,[[7],[3,'item']]])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_32=true;
var x=['./pages/video_channel/join-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_32_1()
var lA6=_n('view')
_rz(z,lA6,'class',0,e,s,gg)
var aB6=_n('view')
_rz(z,aB6,'class',1,e,s,gg)
var eD6=_n('view')
_rz(z,eD6,'class',2,e,s,gg)
var bE6=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(eD6,bE6)
var oF6=_n('view')
_rz(z,oF6,'class',5,e,s,gg)
var xG6=_n('view')
_rz(z,xG6,'class',6,e,s,gg)
var oH6=_oz(z,7,e,s,gg)
_(xG6,oH6)
_(oF6,xG6)
var fI6=_n('text')
var cJ6=_oz(z,8,e,s,gg)
_(fI6,cJ6)
_(oF6,fI6)
_(eD6,oF6)
_(aB6,eD6)
var hK6=_n('view')
_rz(z,hK6,'class',9,e,s,gg)
var oL6=_oz(z,10,e,s,gg)
_(hK6,oL6)
_(aB6,hK6)
var cM6=_n('view')
_rz(z,cM6,'class',11,e,s,gg)
var oN6=_mz(z,'image',['class',12,'showMenuByLongpress',1,'src',2],[],e,s,gg)
_(cM6,oN6)
_(aB6,cM6)
var lO6=_n('view')
_rz(z,lO6,'class',15,e,s,gg)
var aP6=_oz(z,16,e,s,gg)
_(lO6,aP6)
_(aB6,lO6)
var tC6=_v()
_(aB6,tC6)
if(_oz(z,17,e,s,gg)){tC6.wxVkey=1
var tQ6=_n('view')
_rz(z,tQ6,'class',18,e,s,gg)
var eR6=_v()
_(tQ6,eR6)
var bS6=function(xU6,oT6,oV6,gg){
var cX6=_n('view')
_rz(z,cX6,'class',21,xU6,oT6,gg)
var hY6=_mz(z,'image',['class',22,'src',1],[],xU6,oT6,gg)
_(cX6,hY6)
var oZ6=_n('view')
_rz(z,oZ6,'class',24,xU6,oT6,gg)
var c16=_oz(z,25,xU6,oT6,gg)
_(oZ6,c16)
_(cX6,oZ6)
_(oV6,cX6)
return oV6
}
eR6.wxXCkey=2
_2z(z,19,bS6,e,s,gg,eR6,'item','index','{{item}}')
_(tC6,tQ6)
}
tC6.wxXCkey=1
_(lA6,aB6)
_(r,lA6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/video_channel/join-group/index.wxml'] = [$gwx11_XC_32, './pages/video_channel/join-group/index.wxml'];else __wxAppCode__['pages/video_channel/join-group/index.wxml'] = $gwx11_XC_32( './pages/video_channel/join-group/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/video_channel/join-group/index.wxss'] = setCssToHead([[2,"./common/toast/toast.wxss"],[2,"./pages/video_channel/styles/common.wxss"],".",[1],"page-wrapper{box-sizing:border-box;min-height:100vh;height:100%;padding-top:",[0,171],";background:url(https://img13.360buyimg.com/imagetools/jfs/t1/202609/21/8263/87699/615134c0Ef9be1ecf/9db9137a71c47246.png);background-repeat:no-repeat;background-size:100% auto}\n.",[1],"page-wrapper .",[1],"page-container{position:relative;-webkit-flex-direction:column;flex-direction:column;margin:0 auto;width:",[0,700],";height:",[0,939],";background:url(https://img10.360buyimg.com/imagetools/jfs/t1/145990/19/24060/59153/6166b776E8a46efa5/6bf04afc466ec4d0.png);background-repeat:no-repeat;background-size:100% auto}\n.",[1],"page-wrapper .",[1],"page-container,.",[1],"page-wrapper .",[1],"page-title-wrap{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center}\n.",[1],"page-wrapper .",[1],"page-title-wrap{position:absolute;top:",[0,-11],";left:0;-webkit-flex-direction:row;flex-direction:row;width:100%;-webkit-justify-content:center;justify-content:center}\n.",[1],"page-wrapper .",[1],"page-title{display:-webkit-flex;display:flex;margin-left:",[0,14],";height:",[0,84],";line-height:",[0,84],";font-size:",[0,28],";font-family:PingFangSC;font-weight:600;color:#fff}\n.",[1],"page-wrapper .",[1],"page-title .",[1],"yellow-txt{display:inline-block;max-width:",[0,258],";color:#f4a01f}\n.",[1],"page-wrapper .",[1],"user-icon{width:",[0,84],";height:",[0,84],";border:",[0,2]," solid #fff;border-radius:",[0,84],"}\n.",[1],"page-wrapper .",[1],"benefit-title{width:",[0,335],";text-align:center;margin-top:",[0,220],";font-size:",[0,46],";line-height:1;font-family:PingFangSC;font-weight:500;color:#bf7e4b}\n.",[1],"page-wrapper .",[1],"qr-code{margin-top:",[0,26],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;-webkit-align-items:center;align-items:center;width:",[0,236],";height:",[0,236],";background:#f3c57c;border-radius:",[0,10],"}\n.",[1],"page-wrapper .",[1],"qr-code .",[1],"img{width:",[0,216],";height:",[0,216],"}\n.",[1],"page-wrapper .",[1],"qr-code-desc{margin-top:",[0,18],";font-size:",[0,22],";line-height:",[0,30],";font-family:PingFangSC;font-weight:400;color:#979797}\n.",[1],"page-wrapper .",[1],"benefit-wrap{margin-top:",[0,172],"}\n.",[1],"page-wrapper .",[1],"benefit-item{display:-webkit-flex;display:flex;-webkit-align-items:center;align-items:center;font-size:",[0,30],";font-family:PingFangSC;font-weight:500;color:#fdcf9d}\n.",[1],"page-wrapper .",[1],"benefit-txt{max-width:",[0,380],"}\n.",[1],"page-wrapper .",[1],"benefit-icon{margin-right:",[0,14],";width:",[0,34],";height:",[0,34],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/video_channel/join-group/index.wxss:1:493)",{path:"./pages/video_channel/join-group/index.wxss"});
}