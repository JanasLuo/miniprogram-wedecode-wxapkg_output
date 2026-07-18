var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-components/add-to-mine-bubble/index',{"component":true,"usingComponents":{"education-pop":"../components/component-education-pop/index"}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-components/components/component-education-pop/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-components/components/mt-flash-aside-v4/index',{"component":true,"usingComponents":{"component-img":"../../../../index/components/component-img/index"}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-components/components/mt-flash-layer-v2/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-components/components/mt-flash-mask-v2/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-components/red-packet-pop/index',{"component":true,"usingComponents":{"mt-flash-layer-v2":"../components/mt-flash-layer-v2/index","mt-flash-mask-v2":"../components/mt-flash-mask-v2/index","mt-flash-aside-v4":"../components/mt-flash-aside-v4/index"}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-mine-components/guide-layer/index',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-mine-components/mine-aside/index',{"component":true,"usingComponents":{"mine-mt-flash-aside-v4":"../../index-components/components/mt-flash-aside-v4/index"}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-mine-components/mine-order-status-card/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-mine-components/mine-swiper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/index-mine-components/mt-mine-card-other-v2/index',{"component":true,"usingComponents":{"mine-guide-layer":"../guide-layer/index","novel-mine":"plugin://wx4550a456696a513a/novel-mine"},"componentPlaceholder":{"novel-mine":"view"}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/loading-content/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/vtabs/vtabs-feedflow/index',{"component":true,"usingComponents":{"loading-content":"../../loading-content/index"},"componentPlaceholder":{"loading-content":"view"}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/wallet-components/ehc-biz-container/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/wallet-components/ehc-biz-img/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('mtpt-async/wallet-components/wallet-wx/index',{"component":true,"usingComponents":{"ehc-biz-container":"../ehc-biz-container/index","ehc-biz-img":"../ehc-biz-img/index"}});__wxCodeSpace__.addTemplateDependencies("mtpt-async/vtabs/vtabs-feedflow/index",["mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount","mtpt-async/vtabs/vtabs-feedflow/tpls/single/single"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17 || [];
function gz$gwx17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_1)return __WXML_GLOBAL__.ops_cached.$gwx17_1
__WXML_GLOBAL__.ops_cached.$gwx17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'discountV3'])
Z([3,'sc-card-v3'])
Z([3,'sc-card-top-v3'])
Z([3,'onImageError'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([1,true])
Z([3,'scaleToFill'])
Z([[7],[3,'showMenuByLongpress']])
Z(z[4])
Z([3,'display: block;width: 100%;height: 100%;'])
Z([[7],[3,'isWebp']])
Z([[6],[[7],[3,'item']],[3,'ts']])
Z([[6],[[7],[3,'item']],[3,'imgTagSrc']])
Z([a,[3,'image-tag-wrap '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'imageTag2']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'fromYX']],[1,'image-tag-yx-bg'],[1,'image-tag-bg']],[1,'']]])
Z([3,'image-tag-yellow'])
Z([3,'heightFix'])
Z(z[12])
Z([[6],[[7],[3,'item']],[3,'imageTag2']])
Z([[6],[[7],[3,'item']],[3,'fromAd']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'item']],[3,'subTitle2']],[[6],[[7],[3,'item']],[3,'subTitle3']]],[[6],[[7],[3,'item']],[3,'subTitle4']]],[[6],[[7],[3,'item']],[3,'subTitle5']]],[[6],[[7],[3,'item']],[3,'subTitle6']]])
Z([3,'sc-desc-tags-v3'])
Z([[6],[[7],[3,'item']],[3,'subTitle2']])
Z([[6],[[7],[3,'item']],[3,'subTitle3']])
Z([[6],[[7],[3,'item']],[3,'subTitle4']])
Z([[6],[[7],[3,'item']],[3,'subTitle5']])
Z([[6],[[7],[3,'item']],[3,'subTitle6']])
Z([3,'card-bottom-wrap-v3'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'mainMessage2']],[[2,'&&'],[[6],[[7],[3,'item']],[3,'tags']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'length']],[1,0]]]])
Z([3,'card-price-info-v3'])
Z([[6],[[7],[3,'item']],[3,'mainMessage2']])
Z([[6],[[7],[3,'item']],[3,'mainMessage']])
Z([[6],[[7],[3,'item']],[3,'subMessage']])
Z([3,'tagText'])
Z([[6],[[7],[3,'item']],[3,'tags']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'tags']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'tags']],[3,'length']],[1,0]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'fromDaocanDeal']]]])
Z([[6],[[7],[3,'item']],[3,'recReasonText']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'shopName']],[[6],[[7],[3,'item']],[3,'shopIcon']]])
Z([3,'shop-info'])
Z([3,'shop-icon'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'shopIcon']])
Z([3,'shop-arrow'])
Z([3,'https://p0.meituan.net/travelcube/e8b19faa34a5307553f8af3ca57f5361192.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_1);return __WXML_GLOBAL__.ops_cached.$gwx17_1
}
function gz$gwx17_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_2)return __WXML_GLOBAL__.ops_cached.$gwx17_2
__WXML_GLOBAL__.ops_cached.$gwx17_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'mainMessage2']],[[2,'&&'],[[6],[[7],[3,'item']],[3,'priceTags']],[[6],[[6],[[7],[3,'item']],[3,'priceTags']],[3,'length']]]])
Z([3,'single'])
Z([3,'single-special-card'])
Z([3,'single-special-card-top'])
Z([3,'card-image'])
Z([3,'200'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'300'])
Z([[6],[[7],[3,'item']],[3,'imageTag']])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'_from']],[1,'POI_WAIMAI_AD']],[[2,'==='],[[6],[[7],[3,'item']],[3,'_from']],[1,'DEAL_AD']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'_from']],[1,'PRODUCT_AD']]])
Z([3,'single-special-card-middle'])
Z([3,'special-card-desc'])
Z([[6],[[7],[3,'item']],[3,'subTitle2']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subTitle3']],[[2,'!'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'subTitle2']],[[6],[[6],[[7],[3,'item']],[3,'subTitle2']],[3,'length']]],[[6],[[7],[3,'item']],[3,'subTitle4']]],[[6],[[6],[[7],[3,'item']],[3,'subTitle4']],[3,'length']]],[[2,'>'],[[2,'+'],[[6],[[6],[[7],[3,'item']],[3,'subTitle2']],[3,'length']],[[6],[[6],[[7],[3,'item']],[3,'subTitle4']],[3,'length']]],[1,10]]]]])
Z([[6],[[7],[3,'item']],[3,'subTitle4']])
Z([[6],[[7],[3,'item']],[3,'subTitle']])
Z([3,'card-price-info'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'priceTags']],[[6],[[6],[[7],[3,'item']],[3,'priceTags']],[3,'length']]])
Z([3,'sc-main-price'])
Z([[6],[[7],[3,'item']],[3,'mainMessage']])
Z([[6],[[7],[3,'item']],[3,'mainMessage2']])
Z([[6],[[7],[3,'item']],[3,'subMessage']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_2);return __WXML_GLOBAL__.ops_cached.$gwx17_2
}
__WXML_GLOBAL__.ops_set.$gwx17=z;
__WXML_GLOBAL__.ops_init.$gwx17=true;
var nv_require=function(){var nnm={"m_./mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml:comMargin":np_0,"p_./mtpt-async/vtabs/vtabs-feedflow/wxs/countdown.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml']={};
f_['./mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml']['comMargin'] =nv_require("m_./mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml:comMargin");
function np_0(){var nv_module={nv_exports:{}};var nv_msg = (function (nv_index){return(nv_index && nv_index !== 0 && (nv_index + 1) % 5 == 0)});nv_module.nv_exports.nv_hasMargin = nv_msg;return nv_module.nv_exports;}

f_['./mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml']={};
f_['./mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml']['countdown'] =f_['./mtpt-async/vtabs/vtabs-feedflow/wxs/countdown.wxs'] || nv_require("p_./mtpt-async/vtabs/vtabs-feedflow/wxs/countdown.wxs");
f_['./mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml']['countdown']();

f_['./mtpt-async/vtabs/vtabs-feedflow/wxs/countdown.wxs'] = nv_require("p_./mtpt-async/vtabs/vtabs-feedflow/wxs/countdown.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_curTime = 0;var nv_timers = ({});var nv_allClear = '';function nv_countdown(nv_ownerInstance,nv_instance,nv_timeCounts,nv_index,nv_prefix){nv_timeCounts=undefined===nv_timeCounts?0:nv_timeCounts;if (nv_allClear === 'true'){nv_timers = ({});return};if (nv_timers[((nt_0=(nv_prefix + 'timer' + nv_index),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))].nv_clear)return;;nv_instance.nv_requestAnimationFrame((function (){if (nv_timeCounts == 60){nv_timeCounts = 0;nv_curTime = nv_formatTime(nv_timers[((nt_1=(nv_prefix + 'timer' + nv_index),null==nt_1?undefined:'number'=== typeof nt_1?nt_1:"nv_"+nt_1))].nv_timestamp);if (!nv_curTime){nv_timers[((nt_2=(nv_prefix + 'timer' + nv_index),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))].nv_clear = true;var nv_setClassName = 'clear-' + nv_prefix + '-timer';nv_instance.nv_addClass(nv_setClassName);if (nv_ownerInstance.nv_selectComponent('.' + nv_prefix + '-bottom-' + nv_index)){nv_ownerInstance.nv_selectComponent('.' + nv_prefix + '-bottom-' + nv_index).nv_setStyle('padding-top: 20rpx;')}};var nv_style = 'visibility: visible; --countdown-str: ' + '\x22 ' + nv_curTime + '\x22';nv_instance.nv_setStyle(nv_style)};nv_countdown(nv_ownerInstance,nv_instance,nv_timeCounts + 1,nv_index,nv_prefix)}))};function nv_propsChange(nv_newProps,nv_oldProps,nv_ownerInstance,nv_instance){if (nv_newProps){var nv_index = nv_newProps.nv_split('_')[(0)];var nv_timestamp = nv_newProps.nv_split('_')[(1)];nv_allClear = nv_newProps.nv_split('_')[(2)];var nv_timerPrefix = nv_newProps.nv_split('_')[(3)];if (nv_timestamp === 'undefined')return;;if (!nv_timers[((nt_7=(nv_timerPrefix + 'timer' + nv_index),null==nt_7?undefined:'number'=== typeof nt_7?nt_7:"nv_"+nt_7))]){nv_timers[((nt_8=(nv_timerPrefix + 'timer' + nv_index),null==nt_8?undefined:'number'=== typeof nt_8?nt_8:"nv_"+nt_8))] = ({});nv_timers[((nt_9=(nv_timerPrefix + 'timer' + nv_index),null==nt_9?undefined:'number'=== typeof nt_9?nt_9:"nv_"+nt_9))].nv_index = nv_index;nv_timers[((nt_10=(nv_timerPrefix + 'timer' + nv_index),null==nt_10?undefined:'number'=== typeof nt_10?nt_10:"nv_"+nt_10))].nv_timestamp = nv_timestamp;nv_timers[((nt_11=(nv_timerPrefix + 'timer' + nv_index),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))].nv_clear = false};nv_countdown(nv_ownerInstance,nv_instance,0,nv_index,nv_timerPrefix)}};function nv_formatTime(nv_time){var nv_now = Date.nv_now();var nv_leftTime = nv_time - nv_now;var nv_h;var nv_m;var nv_s;if (nv_leftTime >= 0){nv_h = Math.nv_floor(nv_leftTime / 1000 / 60 / 60);nv_m = Math.nv_floor(nv_leftTime / 1000 / 60 % 60);nv_s = Math.nv_floor(nv_leftTime / 1000 % 60);if (nv_h < 10){nv_h = "0" + nv_h};if (nv_m < 10){nv_m = "0" + nv_m};if (nv_s < 10){nv_s = "0" + nv_s};return(nv_h + " : " + nv_m + " : " + nv_s)} else {return("")}};nv_module.nv_exports = ({nv_propsChange:nv_propsChange,});return nv_module.nv_exports;}

var x=['./mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml','./mtpt-async/vtabs/vtabs-feedflow/tpls/single/single.wxml'];d_[x[0]]={}
d_[x[0]]["discountV3"]=function(e,s,r,gg){
var z=gz$gwx17_1()
var b=x[0]+':discountV3'
r.wxVkey=b
gg.f=$gdc(f_["./mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var oH=_mz(z,'image',['binderror',3,'data-url',1,'lazyLoad',2,'mode',3,'showMenuByLongpress',4,'src',5,'style',6,'webp',7],[],e,s,gg)
_(oD,oH)
var fE=_v()
_(oD,fE)
if(_oz(z,11,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,12,e,s,gg)){cF.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',13,e,s,gg)
var lK=_mz(z,'image',['class',14,'mode',1,'src',2],[],e,s,gg)
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,17,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(cF,cI)
}
var hG=_v()
_(oD,hG)
if(_oz(z,18,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,19,e,s,gg)){xC.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',20,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,21,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,22,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,23,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(aL,oP)
if(_oz(z,24,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(aL,xQ)
if(_oz(z,25,e,s,gg)){xQ.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
_(xC,aL)
}
var oR=_n('view')
_rz(z,oR,'class',26,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,27,e,s,gg)){fS.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',28,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,29,e,s,gg)){cW.wxVkey=1
var lY=_v()
_(cW,lY)
if(_oz(z,30,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,31,e,s,gg)){oX.wxVkey=1
}
var aZ=_v()
_(oV,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,35,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,33,t1,e,s,gg,aZ,'tagText','index','index')
cW.wxXCkey=1
oX.wxXCkey=1
_(fS,oV)
}
var cT=_v()
_(oR,cT)
if(_oz(z,36,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,37,e,s,gg)){hU.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',38,e,s,gg)
var c8=_mz(z,'image',['class',39,'mode',1,'src',2],[],e,s,gg)
_(f7,c8)
var h9=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(f7,h9)
_(hU,f7)
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
hU.wxXCkey=3
_(oB,oR)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx17_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["single"]=function(e,s,r,gg){
var z=gz$gwx17_2()
var b=x[1]+':single'
r.wxVkey=b
gg.f=$gdc(f_["./mtpt-async/vtabs/vtabs-feedflow/tpls/single/single.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',2,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var cF=_mz(z,'image',['class',4,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,9,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,10,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var hG=_n('view')
_rz(z,hG,'class',11,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',12,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,13,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,14,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,15,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,16,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(oB,hG)
var tM=_n('view')
_rz(z,tM,'class',17,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,18,e,s,gg)){eN.wxVkey=1
}
else{eN.wxVkey=2
var oP=_n('view')
_rz(z,oP,'class',19,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,21,e,s,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(eN,oP)
}
var bO=_v()
_(tM,bO)
if(_oz(z,22,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(oB,tM)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx17_2()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
xC.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml'] = [$gwx17, './mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml'];else __wxAppCode__['mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml'] = $gwx17( './mtpt-async/vtabs/vtabs-feedflow/tpls/discount/discount.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/vtabs/vtabs-feedflow/tpls/single/single.wxml'] = [$gwx17, './mtpt-async/vtabs/vtabs-feedflow/tpls/single/single.wxml'];else __wxAppCode__['mtpt-async/vtabs/vtabs-feedflow/tpls/single/single.wxml'] = $gwx17( './mtpt-async/vtabs/vtabs-feedflow/tpls/single/single.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/index-components/utils/gaea-request-v2.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,n=require("../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),u=a(require("../../../npm/@mtfe/mt-weapp-api/dist/index.js")),p=a(require("../../../npm/@mtfe/mt-weapp-city/index.js")),s=r(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),d=require("../../../utils/guide-layer-status.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,l={},m=null,f=getApp(),h=function(){var e=f.globalData.openId;return new Promise((function(r){e?r(e):f.getOpenId().then((function(e){r(e)}))}))},g=function(){var r=i(o().mark((function r(a,n){var t,i,s,l,g,T,M;return o().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,new Promise((function(e){f.finger.then((function(r){r.finger.g((function(r){e(r||"")}))}))}));case 2:return t=r.sent,r.next=5,getApp().getAuthInfo();case 5:return i=r.sent,r.next=8,p.getLocation();case 8:return s=r.sent,r.next=11,h();case 11:return l=r.sent,r.next=14,new Promise((function(e){c.getSystemInfo({success:function(r){"ios"===r.platform?e("iphone"):e("android")}})}));case 14:if(g=r.sent,T=i.openIdCipher,!m){r.next=18;break}return r.abrupt("return",m);case 18:return M={platform:13,expoId:T,appletsFingerprint:t,cityId:a,pt:g,version:"10.0.200",uuId:i.uuid||0,latlng:"".concat(s.latitude,",").concat(s.longitude),openId:l,requestSource:1},n&&Object.assign(M,{pageSource:1}),m=u.request({url:"https://web.meituan.com/newUser/returnMoney/popWindow",method:"POST",header:{token:i.token},data:M,unforced:!0}).then((function(r){return m=null,r.data&&0===r.data.code&&r.data.data&&r.data.data.resourcesMap?(e=r&&r.header&&r.header[d.traceIdKey],r.data.data):n?"mtPopDataError":void 0})),r.abrupt("return",m);case 22:case"end":return r.stop()}}),r)})));return function(e,a){return r.apply(this,arguments)}}(),T=function(){l={},m=null};s.default.on("apiEnvChanged",T),s.default.on("login",T),module.exports={getMaskData:function(e){return g(e).then((function(e){var r=e&&e.resourcesMap;if(r&&r.WXMTIndexWindowArea&&r.WXMTIndexWindowArea.length){var a=[],n=[];return r.WXMTIndexWindowArea.forEach((function(r){1===r.abPop?(e&&e.participator&&e.participator.headCounts&&e.participator.avatars&&(r.participator=e.participator),r.trackType="newUser",a.push(r)):2===r.abPop&&n.push(r)})),a.length?{abPop:a[0],normalPop:n[0]}:{normalPop:n[0]}}return null}))},getBannerData:function(e){return l[e]&&l[e].WXMTTopBannerArea?Promise.resolve(l[e].WXMTTopBannerArea):g(e).then((function(e){var r=e&&e.resourcesMap;return r&&r.WXMTTopBannerArea}))},getAsideData:function(e){return l[e]&&l[e].WXMTIndexLayerArea?Promise.resolve(l[e].WXMTIndexLayerArea[0]):g(e).then((function(e){var r=e&&e.resourcesMap;return r&&r.WXMTIndexLayerArea&&r.WXMTIndexLayerArea[0]}))},getIsNewUser:function(e){return l.isNewUser?l.isNewUser:g(e).then((function(){return l.isNewUser}))},clearCache:T,getMtHomeMaskData:function(r,a){return g(r,a).then((function(o){if(a&&"mtPopDataError"===o)return"mtPopDataError";var i,u=o||{},p=u.resourcesMap,c=u.wxMTIndexWindowAreaType,m=u.wxMTIndexWindowAreaShow,f=u.popTimes,h=u.wxMTGuideWindowAreaShow,g={},T=(p||{}).WXMTKingKongGuideArea;if(h&&T&&T.length>0){var M=T[0]&&T[0].materialMap||{};g={highLightId:M.cateId,imgUrl:M.imgUrl,targetUrl:M.target,canShowGuide:h,traceId:e}}if(m&&null!==f){if(2===c){var I=[],w=[],W=p&&p.WXMTRedEnvelopeImageArea&&p.WXMTRedEnvelopeImageArea.length,v=p&&p.WXMTRedEnvelopeCouponArea&&p.WXMTRedEnvelopeCouponArea.length;if(!W||!v)return null;if(W){var A=p.WXMTRedEnvelopeImageArea[0]||{},x=A.resourceId,y=A.resourceName,b=p.WXMTRedEnvelopeImageArea[0].materialMap||{},X=b.imageUrl,P=b.target,E=b.color;I.push({headerImage:X,headerUrl:P,color:E,headerResourceId:x,headerResourceName:y})}v&&p.WXMTRedEnvelopeCouponArea.forEach((function(e){var r=(e||{}).resourceId,a=e&&e.materialMap||{},n=a.ifnew,t=a.target,o=e&&e.couponResult&&e.couponResult.couponDetails[0],i=o||{},u=i.discount,p=i.useEndTime,s=o||{},d=s.title,c=s.money,l=s.minConsume,m=s.playWayId,f="".concat(u);(u=new Array(2))[0]=f.slice(2,3),u[1]=f.slice(3);var h=new Date(p);p="".concat(h.getFullYear(),".")+"".concat(h.getMonth()+1<10?"0".concat(h.getMonth()+1):h.getMonth()+1,".")+h.getDate(),w.push({contentUrl:t,isNew:n,title:d,money:c,discount:u,useEndTime:p,minConsume:l,resourceId:r,playTypeId:m})})),i={normalPop:t(t({popTimes:f,maskType:c},I[0]),{},{redPacketContent:w})}}else if(1===c&&p&&p.WXMTIndexWindowArea&&p.WXMTIndexWindowArea.length){var R=[],q=[];p.WXMTIndexWindowArea.forEach((function(e){1===e.abPop?(o&&o.participator&&o.participator.headCounts&&o.participator.avatars&&(e.participator=o.participator),e.trackType="newUser",R.push(e)):2===e.abPop&&(e.maskType=c,e.popTimes=f,q.push(e))})),i=R.length?{abPop:R[0],normalPop:q[0]}:{normalPop:q[0]}}}else!(0,d.getGuideLayerStatus)(d.guidePageSource.home)&&h?s.default.emit(d.guideEventEunm.redPopRendered,g):h||s.default.emit(d.guideEventEunm.homeLayerRendered);l[r]&&l[r].WXMTIndexLayerArea&&n(l[r].WXMTIndexLayerArea,1)[0];var D=o&&o.resourcesMap;return{maskData:i,asideData:D&&D.WXMTIndexLayerArea&&D.WXMTIndexLayerArea[0],guideLayerData:g}}))}};
},{isPage:false,isComponent:false,currentFile:'mtpt-async/index-components/utils/gaea-request-v2.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/index-components/utils/pre-fetch-data.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../../../npm/@mtfe/mt-weapp-api/dist/index.js")),i={_lotteryProm:null},o={"dynamic-page/index?scene=tab-bar|mt-lottery":function(){var e=getApp();i._lotteryProm=new Promise(function(){var i=r(t().mark((function r(i){var o,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.globalData.token,t.next=3,e.getLocalCity().then((function(e){var t=(e||{}).id;return void 0===t?1:t})).catch((function(e){return console.log("========>>>>获取cityId失败：",JSON.stringify(e)),1}));case 3:a=t.sent,n.request({url:"https://fe-openapi.meituan.com/api/redenv/activityList",header:{token:o},data:{cityId:a},success:function(e){var t=e.data,r=t.code,n=t.data;i(0===r&&n?n:null)},fail:function(){i(null)}});case 5:case"end":return t.stop()}}),r)})));return function(e){return i.apply(this,arguments)}}()).then((function(e){return e})).catch((function(){return null}))}};module.exports={prefetchFn:function(e,t){return o[e]?o[e](t):Promise.resolve()},getLotteryPrefetchData:function(){if(i._lotteryProm){var e=i._lotteryProm;return i._lotteryProm=null,e}return Promise.resolve(null)}};
},{isPage:false,isComponent:false,currentFile:'mtpt-async/index-components/utils/pre-fetch-data.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'mtpt-async/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/vtabs/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.feedConfig=void 0;exports.feedConfig={fenleiFeed:{feedType:"infiniteFeed",scene:"wxMenu",tplName:"single"},hotelRoomFeed:{feedType:"limitedFeed",scene:"hotelRoomCode",tplName:"double",tabKey:"hotelRoom",tabIndex:0,activeTab:0}};
},{isPage:false,isComponent:false,currentFile:'mtpt-async/vtabs/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/vtabs/feedflow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../@babel/runtime/helpers/defineProperty"),o=e(require("../../npm/@mtfe/mt-weapp-event/lib/index.js")),n=require("./utils.js"),s=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,c=require("../../npm/@mtfe/mt-weapp-sdks/index.js").urlSDK,u=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),l=require("../../utils/util.js"),d=require("../../config.js"),m=getApp();function p(){var e=m.globalData.openId;return new Promise((function(t){e?t(e):m.getOpenId().then((function(e){t(e)}))}))}function f(){var e=m.globalData.location;return new Promise((function(t){e?t(e):m.getLocation().then((function(e){t(e)}))}))}function g(e){var t=e.data,a=e.data.data,r=[],i=t.tab&&t.tab.selected||null,o=t.tab&&t.tab.allTabs&&t.tab.allTabs.length&&t.tab.allTabs.filter((function(e){return e&&e.tabId===i}))||[],s=o&&o.length&&o[0]&&o[0].tabContent||"精选推荐";if(i){var u=m.globalData.cityInfo&&m.globalData.cityInfo.id||1;if(this.feedStatus.recParams.globalId=t.globalId,this.feedStatus.recParams.sessionId=t.sessionId,this.feedStatus.recParams.tab=i,t.bottom&&(!a||!a.length)){this.feedStatus.isReachBottom=!0;var d="没有更多了";return this.data&&"hotelRoomFeed"===this.data.feedName&&(d="没有更多了~"),this.setData({isReachBottom:this.feedStatus.isReachBottom,loadText:d}),{}}return a&&a.length&&a.forEach((function(e){if(function(e){return!("deal"===e._type&&e.mge&&["DAOCAN_COUPON_DEAL","LVYOU_GROUP_DEAL_TOPIC","LVYOU_HOTEL_DEAL_TOPIC","LVYOU_GROUP_DEAL","LVYOU_HOTEL_DEAL","LVYOU_MENPIAO_DEAL"].indexOf(e.mge.apiType)>-1)}(e)){-1===e.imageUrl.indexOf("300w_300h_")&&(e.imageUrl=(0,n.formatURI)(e.imageUrl,{w:300,h:300,e:1,c:1}));var t=e._type,a=e.mge,i=e._from,o=e._id,s=e._iUrl;if(l.isAppUrl(s)||"poi"===t)switch(t){case"deal":"DAOCAN_DEAL"===a.apiType?e.jumperUrl="/food/pages/mt/deal/deal?dealId=".concat(o):e.jumperUrl="/gc/pages/deal/dealdetail/dealdetail?dealid=".concat(o,"&nsrc=6");break;case"poi":"MPOI_MOVIE"===i?(e.items[0].imageUrl=(0,n.formatURI)(e.items[0].imageUrl,{w:220,h:335,e:1,c:1}),e.items[1].imageUrl=(0,n.formatURI)(e.items[1].imageUrl,{w:114,h:168,e:1,c:1}),e.items[2].imageUrl=(0,n.formatURI)(e.items[2].imageUrl,{w:114,h:166,e:1,c:1}),e.jumperUrl="/movie/pages/cinema/cinema?poiId=".concat(o)):"POI_HOTEL"===i||"POI_HOTEL2"===i?e.jumperUrl="/hotel/pages/poi/poi?poiId=".concat(o,"&poiCity=").concat(u):"POI_LVYOU"===i?e.jumperUrl="/ticket/mpvue-pages/pages/poi/poi?poiId=".concat(o):"POI_DAOCAN"===a.apiType?e.jumperUrl="/mt/pages/food/poi?id=".concat(o):e.jumperUrl="/mt/pages/poi/poi?id=".concat(o);break;case"film":e.imageUrl=(0,n.formatURI)(e.imageUrl,{w:335,h:477,e:1,c:1}),e.jumperUrl="/movie/pages/cinema/movie?movieId=".concat(o);break;case"sku_youxuan":e.jumperUrl=function(e){if(!e)return null;var t=c.urlParse(e).query;return t.targetPath?-1===t.targetPath.indexOf("?")?"/youxuan".concat(t.targetPath,"?utm_campaign=48e38000"):"/youxuan".concat(t.targetPath,"&utm_campaign=48e38000"):null}(s),-1===e.imageUrl.indexOf("335w_260h_")&&(e.imageUrl=(0,n.formatURI)(e.imageUrl,{w:335,h:260,e:1,c:1}));break;case"prepay":var d=function(e){if(!e)return null;var t=c.urlParse(e).query;if(t.url){var a=decodeURIComponent(t.url),r=c.urlParse(a)||{};return"https://g.dianping.com/fuse/HktMNFLCM?productid=".concat(r.query&&r.query.productid,"&shopid=").concat(r.query&&r.query.shopid,"&product=mtwxapp")}return null}(s),m="/index/pages/h5/h5?weburl=".concat(encodeURIComponent(d));e.jumperUrl=m;break;case"sku_lingshou":e.jumperUrl=function(e){if(!e)return null;try{var t=c.urlParse(e).query;if(t.targetPath){var a=t.targetPath.substring("/pages/index/index?protocol=".length);a=decodeURIComponent(a);var r=c.urlParse(a)||{};return"/maicai/pages/index/index?no_ignore_ext=1&protocol=imaicai%3A%2F%2Fwww.maicai.com%2Fdetail%3FskuId%3D".concat(r.query&&r.query.sku_id,"%26poiId%3D").concat(r.query&&r.query.poiId)}return null}catch(e){console.log("err",e)}}(s)}else e.jumperUrl=s;!e||"DEAL_AD"!==e._from&&"PRODUCT_AD"!==e._from&&"POI_WAIMAI_AD"!==e._from||(e.jumperUrl=s,e.fromAd=!0),r.push(e)}})),{renderData:r,currentSelected:i,recTitle:s}}return{}}function h(){var e=m.globalData.cityInfo;return new Promise((function(t){e?t(e):m.getCityInfo().then((function(e){t(e)}))}))}function b(e){if(e){var t=e.statusCode,a=e.data;if(200!==t||!a||!a.data)return this.showToast("数据异常，请刷新重试"),200===t&&a&&(a.data||a.bottom)||this.triggerEvent("feedNetWorkError",{isFeedNetWorkError:!0}),[];this.triggerEvent("feedNetWorkError",{isFeedNetWorkError:!1}),a.preNum&&(this.feedStatus.feedPreloadNum=a.preNum);var r=g.call(this,e)||{},n=r.renderData,s=r.currentSelected,c=r.recTitle;n&&n.length&&s&&(this.setData(i({},"recData.".concat(s),!0)),o.default.emit("emitTabRecData",{currentSelected:s,renderData:n,recTitle:c}))}}function I(e){return D.apply(this,arguments)}function D(){return(D=r(t().mark((function e(r){var i,o,n,c,g,b,I,D;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!m.globalData.openId){e.next=5;break}i=m.globalData.openId,e.next=8;break;case 5:return e.next=7,p();case 7:i=e.sent;case 8:if(!m.globalData.location){e.next=12;break}o=m.globalData.location,e.next=15;break;case 12:return e.next=14,f();case 14:o=e.sent;case 15:if(!m.globalData.cityInfo){e.next=19;break}n=m.globalData.cityInfo,e.next=22;break;case 19:return e.next=21,h();case 21:n=e.sent;case 22:return c=m.getPrivacyStatusSync("mtpt-wxapp"),/-/g.test(g="8.39.103")&&(b=g.split("-")[0]||[],I=a(b,1),g=I[0]),D={token:m.globalData.token,userid:m.globalData.userId||-1,uuid:m.globalData.uuid||s.getStorageSync("uuid")||"",scene:r&&r.scene,position:"".concat(o.latitude,",").concat(o.longitude),lat:o.latitude,lng:o.longitude,ci:n.id,client:"xiaochengxu",globalId:r&&r.globalId,version_name:g,tab:r&&r.tab,sessionId:r&&r.sessionId,openId:i,action:r&&r.action,waimai_exp:"exp_group",mtPtLawSettings:l.privacyPt2Rec(c)},m.globalData.recommandReqTime=(new Date).getTime(),e.abrupt("return",u.request({url:"".concat(d.guessApi).concat(n.id),query:l.json2Form(D),method:"POST",useSignAndSiua:!0,mtsi:!0,header:{"content-type":"application/json"},unforced:!0}).catch((function(e){throw e})));case 30:e.prev=30,e.t0=e.catch(0),console.log(e.t0);case 33:case"end":return e.stop()}}),e,null,[[0,30]])})))).apply(this,arguments)}module.exports={getFeedData:function(e){var t=this,a=e&&e.detail&&e.detail.eventFrom,r=e&&e.detail&&e.detail.key;if(this&&this.feedStatus&&this.feedStatus instanceof Object){switch(a){case"reachBottom":case"preload":this.feedStatus.recParams.action="loadMore";break;case"changeTab":this.feedStatus.recParams.action="firstPage";break;default:this.feedStatus.recParams.action="loadPage"}if(r){if(this.feedStatus.reqNum++,"limitedFeed"===this.data.feedType&&this.feedStatus&&this.feedStatus.reqNum>2&&("preload"===a||"reachBottom"===a))return;this.feedStatus.gettingData=!0}I.call(this,this.feedStatus&&this.feedStatus.recParams).then((function(e){e.data&&e.data.data&&!e.data.bottom&&!e.data.data.length&&(e.data.bottom=!0),b.call(t,e),t.feedStatus.gettingData=!1,"limitedFeed"===t.data.feedType&&(t.feedStatus.isclickSeeMore=!(!t.feedStatus||2!==t.feedStatus.reqNum)),t.setData({reachBottom:!1,isclickSeeMore:t.feedStatus&&t.feedStatus.isclickSeeMore,isReachBottom:e.data.bottom})})).catch((function(e){console.log("err******",e),t.feedStatus.gettingData=!1,t.setData({reachBottom:!1}),t.triggerEvent("feedNetWorkError",{isFeedNetWorkError:!0}),t.showToast("数据加载失败，请检查您的网络")}))}}};
},{isPage:false,isComponent:false,currentFile:'mtpt-async/vtabs/feedflow.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/vtabs/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ModuleViewObserver=exports.FeedStatus=void 0,exports.formatImg=function(e,t,i){if(!e)return;var a=e;-1===e.indexOf("".concat(t,"w_").concat(i,"h_'"))&&(a=l(e,{w:t,h:i,e:1,l:1}));return a},exports.formatRichTitle=function(e){var t=((e.match(/width\="(\S*)\"/gi)||[])[0]||"").replace("pt","px").replace("=",":"),i=((e.match(/height\=\"(\S*)\"/gi)||[])[0]||"").replace("pt","px").replace("=",":");return e.replace(/<image/gi,"<img style=".concat("".concat(t,";").concat(i,";margin-right:4px;display:inline-block;vertical-align:sub;")))},exports.formatURI=l,exports.recMCReport=function(t){var i=t.adname,a=t.area,o=t.dtype,s=t.exchange_resource_id,l=t.global_id,m=t.id,d=t.index,p=t.item_id,u=t.item_index,h=t.item_type,_=t.load_timestamp,g=t.position,b=t.title,x=t.template_name,v=t.trace,f=t.type,y="b_group_9k9676ij_mc",S={adname:i,area:a,dtype:o,exchange_resource_id:s,global_id:l,id:m,index:d,item_id:p,item_index:u,item_type:h,load_timestamp:_,position:g,title:b,template_name:x,trace:v,type:f};n.lxSDK.setTagWithCtx(this,"group",e({},c,r({bid:y},S))),n.lxSDK.moduleClick(y,S,{cid:c})};var e=require("../../@babel/runtime/helpers/defineProperty"),t=require("../../@babel/runtime/helpers/classCallCheck"),i=require("../../@babel/runtime/helpers/createClass"),a=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../@babel/runtime/helpers/objectSpread2"),n=require("../../npm/@mtfe/mt-weapp-sdks/index.js"),o=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,s=getApp(),c="c_group_gw5n2ai7";function l(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};t=r({},t),e=(e=decodeURIComponent(e)).replace("img.meituan.net","p0.meituan.net");var i=/p([0-1]{1})\.meituan\.net(\/[^@]+)@?(.*)?/;if(i.test(e)){var n=i.exec(e)||[],o=a(n,4),s=o[2],c=o[3];s=s.replace("/w.h/","/");var l=Object.keys(t).map((function(e){return"".concat(t[e]).concat(e)})).join("_");l&&(c=(c?"".concat(c,"|"):"")+l);var m=Array.from(s).reduce((function(e,t){return e+t.charCodeAt(0)|0}),0)%2;return"http://p".concat(m,".meituan.net").concat(s).concat(c?"@".concat(c):"")}return e}function m(e,t,i){var a=this.feedStatus&&this.feedStatus.feedPreloadNum,r=i&&this.feedStatus&&this.feedStatus.gettingData;e&&e.length&&a&&(e[e.length-1].index-t<=a&&!r&&this.getFeedDataCase({detail:{eventFrom:"preload",key:i}}))}exports.FeedStatus=function(){function e(){t(this,e),this.recParams={},this.feedPreloadNum=0,this.gettingData=!1,this.isReachBottom=!1,this.reqNum=0,this.isclickSeeMore=!1}return i(e,[{key:"clearStatus",value:function(){this.feedPreloadNum=0,this.gettingData=!1,this.isReachBottom=!1,this.recParams={},this.reqNum=0,this.isclickSeeMore=!1}}]),e}(),exports.ModuleViewObserver=function(){function e(i){t(this,e),this.thresholds=i.thresholds||[.7],this.observeAll=i.observeAll||!1,this.lxSDK=i.lxSDK,this._observe=null}return i(e,[{key:"observe",value:function(e,t,i,a,r){this._observe=e.createIntersectionObserver({thresholds:this.thresholds,observeAll:this.observeAll}).relativeToViewport({bottom:0}).observe(i,(function(i){var l=i.dataset.index,d=a[l]||{};if(d&&!d.hadReport){var p=d.mge&&d.mge.area||-999,u=d._from||-999,h=e.data.banner&&e.data.banner.resourceId||-999,_=d.mge&&d.mge.globalid,g=d._id,b=(new Date).getTime()-s.globalData.recommandReqTime,x=d.mge&&d.mge.position,v=d.templateName,f=d.mge,y=d._type,S=s.globalData.sysInfo&&s.globalData.sysInfo.windowHeight||o.getSystemInfoSync().windowHeight,w=i.boundingClientRect.bottom<=S&&l<2?0:1;i.boundingClientRect.bottom<=S&&(e.maxFirstScreenNum=e.maxFirstScreenNum>l?e.maxFirstScreenNum:l);var A=0,D=d.mge.transmitTrace_buName;switch(d.mge&&d.mge.item_type){case"POI_WAIMAI":case"POI_SHANGOU":case"POI_LVYOU":A=3;break;case"DEAL_DAOCAN":case"DEAL_DAOZONG":case"DEAL_GROUP":A=4;break;case"SKU_MALL":A=5;break;default:A=0}"fenleiFeed"===r?function(e){var t=e.adname,i=e.area,a=e.dtype,r=e.exchange_resource_id,o=e.global_id,s=e.id,l=e.index,m=e.item_id,d=e.item_index,p=e.item_type,u=e.load_timestamp,h=e.position,_=e.title,g=e.template_name,b=e.trace,x=e.type;n.lxSDK.moduleView("b_group_9k9676ij_mv",{adname:t,area:i,dtype:a,exchange_resource_id:r,global_id:o,id:s,index:l,item_id:m,item_index:d,item_type:p,load_timestamp:u,position:h,title:_,template_name:g,trace:b,type:x},{cid:c})}({adname:-999,area:p,dtype:u,exchange_resource_id:h,global_id:_,id:g,index:l,item_id:-999,item_index:-999,item_type:-999,load_timestamp:b,position:x,title:t,template_name:v,trace:f,type:y}):e.triggerEvent("exposureCardEvent",{contentType:A,id:g,dtype:u,bu:D,itemIndex:l,exposureType:w,trace:f}),a[l].hadReport=!0}m.call(e,a,l,t)}))}},{key:"unobserver",value:function(){this._observe&&(this._observe.disconnect&&this._observe.disconnect(),this._observe=null)}}]),e}();
},{isPage:false,isComponent:false,currentFile:'mtpt-async/vtabs/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("mtpt-async/wallet-components/ehc-basic-api/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),r=require("../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,n={info:{},global:{networkError:{enable:!0},bizError:{enable:!0},imageError:{enable:!0},moduleTime:{enable:!0},navigationError:{enable:!0}},imageDetail:{sizeFlag:!0,formatFlag:!0,downloadFlag:!0}},a=getApp();function c(){return a.HornLite&&a.HornLite.fetch&&a.HornLite.fetch("ehc_wallet_config_topspeed").then((function(e){console.log("ehcConfig: horn download success!"),console.log(e),n=e})).catch((function(e){console.log(e)})),n}var i={};a.HornLite.fetch("fup_prefetch_config_wx").then((function(e){console.log("loadPrefetchConfig: horn download success!"),console.log(e),i=e||{}})).catch((function(e){console.log(e)})),module.exports={ehcConfig:c,ehcRequest:function(e){t.request(o(o({},e),{},{reportError:function(e){var r=c().global.bizError.enable,o=e&&"success"===e.data.status;return r&&!o&&console.log("ehcConfig: response error from biz data!"),{code:"10000",ignoreAjaxError:o&&!r}}}))},ehcNavigateTo:function(n){var l,s=function(e){var o=e.split("?"),t=r(o,2),n=t[0],a=t[1],c={};return(void 0===a?"":a).split("&").forEach((function(e){var o=e.split("="),t=r(o,2),n=t[0],a=t[1];n&&(c[n]=decodeURIComponent(a))})),{url:e,route:(-1===n.indexOf("/")?"/":"")+n,query:c}}(n.url),u=s.url,f=s.route,p=s.query;try{var g=i[f];if(g&&g.enable){u=function(e,r){return r.fupPreFetch="1",{route:e,url:e+"?"+Object.keys(r).map((function(e){return e+"="+encodeURIComponent(r[e])})).join("&"),query:r}}(f,p).url;var h,b=JSON.stringify(g.options),d=b.matchAll(/\$\{(.+?)\}/g),m=e(d);try{for(m.s();!(h=m.n()).done;){var v=h.value,y=r(v,2),w=y[0],q=y[1].split("."),C=r(q,2),E=C[0],F=C[1],j=void 0;switch(E){case"app":j=a[F];break;case"globalData":j=a.globalData[F];break;case"query":j=p[F];break;default:j=""}b=b.replace(w,j||"")}}catch(e){m.e(e)}finally{m.f()}l=JSON.parse(b)}}catch(e){console.error(e)}t.navigateTo(o(o({},n),{},{url:u,success:function(e){l&&function(e,r){if(e&&e.eventChannel){var n={start:Date.now()};e.eventChannel.emit("fupPreFetchApi",{status:"start",options:r,time:n}),t.request(o(o({},r),{},{success:function(o){n.success=Date.now(),e.eventChannel.emit("fupPreFetchApi",{status:"success",options:r,data:o,time:n})},fail:function(o){n.fail=Date.now(),e.eventChannel.emit("fupPreFetchApi",{status:"fail",options:r,data:{type:"api",error:o},time:n})}}))}}(e,l),"function"==typeof n.success&&n.success(e)},fail:function(e){console.log("ehcConfig: jump url error!"),c().global.navigationError.enable&&a.owl.error.pushError({category:"jsError",sec_category:"信息化入口跳转异常",level:"error",content:String(e.errMsg),tags:{602:0}},!0)}}))}};
},{isPage:false,isComponent:false,currentFile:'mtpt-async/wallet-components/ehc-basic-api/index.js'});$gwx17_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_0 || [];
function gz$gwx17_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'home-bubble'])
Z([[7],[3,'showBubble']])
Z([3,'displayGuide'])
Z([3,'home-bubble-wrap'])
Z([a,[3,'top: '],[[7],[3,'customTop']],[3,'px']])
Z([3,'closeBubble'])
Z([3,'home-bubble-icon'])
Z([3,'https://p0.meituan.net/travelcube/620d9674cb6b9d64fd08158772310b3f413.png'])
Z([3,'mine-bubble'])
Z(z[1])
Z(z[2])
Z([3,'mine-bubble-wrap'])
Z([a,z[4][1],z[4][2],[3,'px; right: calc('],[[7],[3,'customRight']],[3,'px - 56rpx); left: calc(452rpx - '],[[7],[3,'customRight']],[3,'px)']])
Z([3,'https://p0.meituan.net/travelcube/b20e9a843e5ff8a89f7c5fa9c095d0718507.png'])
Z(z[5])
Z([3,'mine-bubble-icon'])
Z(z[7])
Z([3,'add-to-mine-bubble'])
Z([[2,'==='],[[7],[3,'type']],[1,'mine']])
Z([[9],[[9],[[9],[[9],[[9],[[8],'closeBubble',[[7],[3,'closeBubble']]],[[8],'showBubble',[[7],[3,'showBubble']]]],[[8],'guideText',[[7],[3,'guideText']]]],[[8],'displayGuide',[[7],[3,'displayGuide']]]],[[8],'customRight',[[7],[3,'customRight']]]],[[8],'customTop',[[7],[3,'customTop']]]])
Z(z[8])
Z(z[19])
Z(z[0])
Z([[7],[3,'showGuide']])
Z(z[12][4])
Z(z[4][2])
Z([[7],[3,'guideTextReport']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_0=true;
var x=['./mtpt-async/index-components/add-to-mine-bubble/index.wxml'];d_[x[0]]={}
d_[x[0]]["home-bubble"]=function(e,s,r,gg){
var z=gz$gwx17_XC_0_1()
var b=x[0]+':home-bubble'
r.wxVkey=b
gg.f=$gdc(f_["./mtpt-async/index-components/add-to-mine-bubble/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',2,'class',1,'style',2],[],e,s,gg)
var oD=_mz(z,'view',['catchtap',5,'class',1],[],e,s,gg)
var fE=_n('image')
_rz(z,fE,'src',7,e,s,gg)
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["mine-bubble"]=function(e,s,r,gg){
var z=gz$gwx17_XC_0_1()
var b=x[0]+':mine-bubble'
r.wxVkey=b
gg.f=$gdc(f_["./mtpt-async/index-components/add-to-mine-bubble/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',10,'class',1,'style',2],[],e,s,gg)
var oD=_n('image')
_rz(z,oD,'src',13,e,s,gg)
_(xC,oD)
var fE=_mz(z,'view',['catchtap',14,'class',1],[],e,s,gg)
var cF=_n('image')
_rz(z,cF,'src',16,e,s,gg)
_(fE,cF)
_(xC,fE)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_0_1()
var fE=_n('view')
_rz(z,fE,'class',17,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,18,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
var cI=_oz(z,20,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],1,1246)
}
else{cF.wxVkey=2
var aL=_v()
_(cF,aL)
var tM=_oz(z,22,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,1387)
}
var hG=_v()
_(fE,hG)
if(_oz(z,23,e,s,gg)){hG.wxVkey=1
var oP=_mz(z,'education-pop',['customRight',24,'customTop',1,'guideText',2],[],e,s,gg)
_(hG,oP)
}
cF.wxXCkey=1
hG.wxXCkey=1
hG.wxXCkey=3
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-components/add-to-mine-bubble/index.wxml'] = [$gwx17_XC_0, './mtpt-async/index-components/add-to-mine-bubble/index.wxml'];else __wxAppCode__['mtpt-async/index-components/add-to-mine-bubble/index.wxml'] = $gwx17_XC_0( './mtpt-async/index-components/add-to-mine-bubble/index.wxml' );
	;__wxRoute = "mtpt-async/index-components/add-to-mine-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-components/add-to-mine-bubble/index.js";define("mtpt-async/index-components/add-to-mine-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),o=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,r=getApp(),s="add-to-mine-bubble",n={home:"添加我的小程序，使用美团更便利",mine:["添加我的小程序","查询订单更便利"],other:"添加我的小程序，查询优惠更便利"},l={home:"添加到手机桌面，使用美团更便利",mine:["添加到手机桌面","查询订单更便利"],other:"添加到手机桌面，查询优惠更便利"};Component({data:{showGuide:!1,showBubble:!1,guideText:"添加到我的小程序，使用更便利"},properties:{type:{type:String,value:"home"},isCanShow:{type:Boolean,value:!1,observer:function(e){e&&this.init()}}},methods:{init:function(){var e=this,h=getCurrentPages(),d=h[h.length-1]||{}||{},p=d.route,b=d.__route__;this.path=p||b;var m={};if(!r.globalData||"embedded"!==r.globalData.apiCategory){var g=(new Date).getTime(),c=u.getStorageSync(s),f=c?c[this.path]:[];if(f&&f.length){var w=[],y=[];f.forEach((function(e){e>g-864e5?y.push(e):e>g-6048e5&&w.push(e)})),y.length<1&&w.length<2&&(m.showBubble=!0,u.setStorage({key:s,data:i(i({},c),{},t({},this.path,[].concat(w,[g])))}))}else m.showBubble=!0,u.setStorage({key:s,data:i(i({},c),{},t({},this.path,[g]))});if(m.showBubble){"index/pages/mt/mt"===this.path&&a.default.emit("index_bubbleShow");var x=n;"android"===(r.globalData.sysInfo||u.getSystemInfoSync()).platform&&(x=l);var _=x[this.properties.type];m.guideText=_,m.guideTextReport=_&&Array.isArray(_)?_.join(""):_,r.getSysInfo((function(t){var a=750/t.windowWidth,u=88/a,s=r.getMenuRect(t),n=s.right-s.left,l=0;r.globalData.supportCustom?l=s.top+u-6:l=u+10-5;m=i(i({},m),{},{customRight:n-75/a,customTop:l}),e.setData(m,(function(){setTimeout((function(){e.closeBubble(!1)}),8e3),o.default.moduleView("b_group_zxwt7ynd_mv",{title:e.data.guideTextReport})}))}))}}},closeBubble:function(e){this.data.showBubble&&(this.setData({showBubble:!1}),"index/pages/mt/mt"===this.path&&a.default.emit("index_bubbleClosed")),e&&o.default.moduleClick("b_group_y4qw28yu_mc",{title:this.data.guideTextReport})},displayGuide:function(){this.closeBubble(!1),this.setData({showGuide:!0}),o.default.moduleClick("b_group_38syw9rn_mc",{title:this.data.guideTextReport})}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-components/add-to-mine-bubble/index.js'});require("mtpt-async/index-components/add-to-mine-bubble/index.js");$gwx17_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_1 || [];
function gz$gwx17_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([[7],[3,'isIosModel']])
Z([3,'navigation-img'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/3a2309a372860f6597f739d05e8fdb6e198279.png'])
Z([a,[3,'top: '],[[7],[3,'customTop']],[3,'px']])
Z([a,[3,'navigation-img '],[[2,'?:'],[[7],[3,'isIosModel']],[1,''],[1,'other']]])
Z(z[3])
Z([3,'https://p1.meituan.net/travelcube/b934fb7c1423c3ee44291ab6c07d729b80661.png'])
Z([a,z[5][1],z[5][2],z[5][3]])
Z([3,'close'])
Z([3,'navigation-btn'])
Z([3,'https://p0.meituan.net/travelcube/a92ac9362a44e012bcdba3a562c489b07499.png'])
Z([a,[3,'top:'],[[2,'?:'],[[7],[3,'isIosModel']],[[2,'+'],[[2,'+'],[[2,'*'],[[7],[3,'customTop']],[1,2]],[1,773]],[1,30]],[[2,'+'],[[2,'+'],[[2,'*'],[[7],[3,'customTop']],[1,2]],[1,650]],[1,30]]],[3,'rpx']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_1=true;
var x=['./mtpt-async/index-components/components/component-education-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_1_1()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
var fS=_n('view')
var cT=_v()
_(fS,cT)
if(_oz(z,1,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'image',['class',2,'mode',1,'src',2,'style',3],[],e,s,gg)
_(cT,hU)
}
else{cT.wxVkey=2
var oV=_mz(z,'image',['class',6,'mode',1,'src',2,'style',3],[],e,s,gg)
_(cT,oV)
}
var cW=_mz(z,'image',['catchtap',10,'class',1,'src',2,'style',3],[],e,s,gg)
_(fS,cW)
cT.wxXCkey=1
cT.wxXCkey=3
cT.wxXCkey=3
_(oR,fS)
}
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-components/components/component-education-pop/index.wxml'] = [$gwx17_XC_1, './mtpt-async/index-components/components/component-education-pop/index.wxml'];else __wxAppCode__['mtpt-async/index-components/components/component-education-pop/index.wxml'] = $gwx17_XC_1( './mtpt-async/index-components/components/component-education-pop/index.wxml' );
	;__wxRoute = "mtpt-async/index-components/components/component-education-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-components/components/component-education-pop/index.js";define("mtpt-async/index-components/components/component-education-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../@babel/runtime/helpers/Arrayincludes");var t=e(require("../../../../npm/@analytics/wechat-sdk/lib/index.js")),i=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;Component({data:{visible:!0,isIosModel:!0},properties:{customTop:{type:Number,value:132},customRight:{type:Number,value:20},guideText:{type:String,value:"教育弹窗"}},lifetimes:{attached:function(){var e=this,i=this.getdeviceInfo();this.setData({isIosModel:i},(function(){t.default.moduleView("b_group_kqhnj9r6_mv",{title:e.properties.guideText})}))},ready:function(){this.countDown()}},methods:{close:function(){this.setData({visible:!1}),clearTimeout(this.timer)},countDown:function(){var e=this;this.timer=setTimeout((function(){e.setData({visible:!1},(function(){clearTimeout(e.timer),t.default.moduleView("b_group_kqhnj9r6_mv",{title:e.properties.guideText})}))}),8e3)},getdeviceInfo:function(){var e=(getApp().globalData&&getApp().globalData.sysInfo||i.getSystemInfoSync()||{}).system;return e&&e.includes("iOS")}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-components/components/component-education-pop/index.js'});require("mtpt-async/index-components/components/component-education-pop/index.js");$gwx17_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_2 || [];
function gz$gwx17_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'asideData']]]])
Z([[6],[[6],[[7],[3,'asideData']],[3,'materialMap']],[3,'AppId']])
Z([3,'onAsideClick'])
Z([3,'none'])
Z([[6],[[6],[[7],[3,'asideData']],[3,'materialMap']],[3,'path']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'asideData']],[3,'materialMap']],[3,'selfTarget']],[1,'self'],[1,'miniProgram']])
Z([[6],[[6],[[7],[3,'asideData']],[3,'materialMap']],[3,'selfTarget']])
Z([3,'92'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'asideData']],[3,'materialMap']],[3,'imageUrl']])
Z([3,'width: 92rpx;'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_2=true;
var x=['./mtpt-async/index-components/components/mt-flash-aside-v4/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_2_1()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'navigator',['appId',1,'bindtap',1,'hoverClass',2,'path',3,'target',4,'url',5],[],e,s,gg)
var t1=_mz(z,'component-img',['height',7,'mode',1,'src',2,'style',3,'width',4],[],e,s,gg)
_(aZ,t1)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-components/components/mt-flash-aside-v4/index.wxml'] = [$gwx17_XC_2, './mtpt-async/index-components/components/mt-flash-aside-v4/index.wxml'];else __wxAppCode__['mtpt-async/index-components/components/mt-flash-aside-v4/index.wxml'] = $gwx17_XC_2( './mtpt-async/index-components/components/mt-flash-aside-v4/index.wxml' );
	;__wxRoute = "mtpt-async/index-components/components/mt-flash-aside-v4/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-components/components/mt-flash-aside-v4/index.js";define("mtpt-async/index-components/components/mt-flash-aside-v4/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,i,t,a,s=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,o=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=o(require("../../../../npm/@analytics/wechat-sdk/lib/index.js")),n=o(require("../../../../store.js")),d=s(require("../../../../utils/pt-report.js")),c=s(require("../../../../utils/util.js")),h=require("../../../../utils/find-page.js"),u=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,l=require("../../../../utils/raptor-click-keys.js"),p=l.dzPoiAsideClick,f=l.foodPoiAsideClick,m=l.indexAsideClick,w=l.mineAsideClick,A={showHalf:!1,animation:u.createAnimation({}),hasTrackView:!1,show:function(){this.animation.translateX(0).step({duration:500,delay:200}),t.setData({asideAnimation:this.animation.export()}),d&&d.reduceAction("aside_render",{type:"render",val:1}),this.hasTrackView||(r.default.moduleView("b_018awzlw",{title:e&&e.resourceId,exchange_resource_id:e&&e.resourceId,trace_id:e&&e.monitor&&e.monitor.eventTracking||-999}),this.hasTrackView=!0)},click:function(){!function(){var t,a=c.getCid();if(a){var s={};s[a]={bid:"b_7c3iqsaq",module:"mpcbl",title:e&&e.resourceId,exchange_resource_id:e&&e.resourceId},r.default.setTagWithCtx(i,"group",s)}r.default.setTagWithCtx(i,"exchange_resource",{exchange_resource_id:null===(t=e)||void 0===t?void 0:t.resourceId,trace_id:e&&e.monitor&&e.monitor.eventTracking||-999}),r.default.moduleClick("b_7c3iqsaq",{title:e&&e.resourceId,exchange_resource_id:e&&e.resourceId,trace_id:e&&e.monitor&&e.monitor.eventTracking||-999})}()},half:function(){this.animation.translateX(34).step({duration:500,delay:0}),t.setData({asideAnimation:this.animation.export()}),d&&d.reduceAction("aside_render",{type:"render",val:1})},hide:function(){this.animation.translateX(100).step({duration:100}),t.setData({asideAnimation:this.animation.export()})}};Component({attached:function(){var s=(i=(0,h.findPage)(this))||{},o=s.route,r=s.__route__;a=o||r,t=this,this.storeAsideData=null,n.default.register({mutations:{showAside:function(i){e=i.asideData,t.storeAsideData=i.asideData,t.setData({asideData:i.asideData}),("index/pages/mt/mt"===a&&i.canAsideShow&&!i.canMaskShow&&i.asideData||i.canMineAsideShow)&&(A.showHalf=!1,A.show())},showHalfAside:function(e){A.showHalf&&!e.shouldHalfShow||("index/pages/mt/mt"===a&&e.canAsideShow||e.canMineAsideShow)&&(A.half(),e.shouldHalfShow=!1,A.showHalf=!0)},hideAside:function(){A.hide()}}}),this.properties.canAsideShow&&this.showAside()},properties:{canMaskShow:{type:Boolean},canAsideShow:{type:Boolean,observer:function(e,i){e&&!i?this.showAside():!e&&i&&A.hide()}},showHalf:{type:Boolean,observer:function(e){e&&!A.showHalf?this.showHalfAside():A.showHalf&&this.showAside()}},asideActivityData:{type:Object,observer:function(){this.showAside()}}},pageLifetimes:{show:function(){var t=(i=(0,h.findPage)(this))||{},s=t.route,o=t.__route__;a=s||o,e=this.storeAsideData}},methods:{onAsideClick:function(){var i=this.getRportKey();d&&d.recordAction(i,{type:"navigate",tags:{url:e&&e.materialMap&&e.materialMap.selfTarget,AppId:e&&e.materialMap&&e.materialMap.AppId,path:e&&e.materialMap&&e.materialMap.path}}),A.click()},getRportKey:function(){var e="index/pages/mine/mine",i="mt/pages/food/poi",t="mt/pages/poi/poi",a={index:m,mine:w,foodPoi:f,dzPoi:p};try{var s=a.index,o=(0,h.findPage)(this)||{},r=o.route,n=o.__route__;switch(r||n,n){case e:s=a.mine;break;case i:s=a.foodPoi;break;case t:s=a.dzPoi}return s}catch(e){return a.index}},showAside:function(){var i=this.properties,t=i.asideActivityData,s=i.canAsideShow,o=i.canMaskShow;this.storeAsideData=t,e=t,this.setData({asideData:t}),"index/pages/mt/mt"===a&&s&&!o&&t&&(A.showHalf=!1,A.show())},showHalfAside:function(){"index/pages/mt/mt"===a&&this.properties.canAsideShow&&(A.half(),A.showHalf=!0)}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-components/components/mt-flash-aside-v4/index.js'});require("mtpt-async/index-components/components/mt-flash-aside-v4/index.js");$gwx17_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_3 || [];
function gz$gwx17_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canLayerShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_3=true;
var x=['./mtpt-async/index-components/components/mt-flash-layer-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_3_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-components/components/mt-flash-layer-v2/index.wxml'] = [$gwx17_XC_3, './mtpt-async/index-components/components/mt-flash-layer-v2/index.wxml'];else __wxAppCode__['mtpt-async/index-components/components/mt-flash-layer-v2/index.wxml'] = $gwx17_XC_3( './mtpt-async/index-components/components/mt-flash-layer-v2/index.wxml' );
	;__wxRoute = "mtpt-async/index-components/components/mt-flash-layer-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-components/components/mt-flash-layer-v2/index.js";define("mtpt-async/index-components/components/mt-flash-layer-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireWildcard").default)(require("../../../../utils/pt-report.js"));Component({properties:{canMaskShow:{type:Boolean,observer:function(t,r){t&&!r?this.setData({canLayerShow:!0}):!t&&r&&this.setData({canLayerShow:!1},(function(){null==e||e.reduceAction("flash_close",{val:1,type:"func"})}))}}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-components/components/mt-flash-layer-v2/index.js'});require("mtpt-async/index-components/components/mt-flash-layer-v2/index.js");$gwx17_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_4 || [];
function gz$gwx17_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'maskData']]]])
Z([a,[3,'mask async-mt-flash-mask '],[[2,'?:'],[[7],[3,'canMaskShow']],[1,''],[1,'mask-hide']]])
Z([[2,'==='],[[6],[[7],[3,'maskData']],[3,'maskType']],[1,1]])
Z([[6],[[6],[[7],[3,'maskData']],[3,'materialMap']],[3,'AppId']])
Z([3,'onMaskClick'])
Z([[6],[[6],[[7],[3,'maskData']],[3,'materialMap']],[3,'selfTarget']])
Z([[6],[[6],[[7],[3,'maskData']],[3,'materialMap']],[3,'path']])
Z([[2,'?:'],[[6],[[6],[[7],[3,'maskData']],[3,'materialMap']],[3,'selfTarget']],[1,'self'],[1,'miniProgram']])
Z(z[5])
Z([[7],[3,'animationImageData']])
Z([3,'mask-content'])
Z([3,'transform: scale(0)'])
Z([3,'mask-image'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'maskData']],[3,'materialMap']],[3,'imageUrl']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'maskData']],[[6],[[7],[3,'maskData']],[3,'participator']]],[[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'avatars']]],[[6],[[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'avatars']],[3,'length']]],[[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'headCounts']]],[[2,'>='],[[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'headCounts']],[1,1000]]],[[2,'==='],[[6],[[7],[3,'maskData']],[3,'trackType']],[1,'newUser']]])
Z([3,'avatar-container'])
Z([[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'avatars']])
Z([3,'avatar-img'])
Z([[7],[3,'item']])
Z([[2,'<='],[[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'headCounts']],[1,99999]])
Z([[2,'>'],[[6],[[6],[[7],[3,'maskData']],[3,'participator']],[3,'headCounts']],[1,99999]])
Z([[2,'==='],[[6],[[7],[3,'maskData']],[3,'maskType']],[1,2]])
Z([3,'red-packet-container'])
Z([3,'onMaskClose'])
Z([3,'red-packet-close-img'])
Z([3,'https://p1.meituan.net/travelcube/d809e29fdf8228922cb118ecdbbe6c881380.png'])
Z([3,'red-packet-header'])
Z([[6],[[7],[3,'maskData']],[3,'headerUrl']])
Z([3,'navigateTo'])
Z([3,'header'])
Z(z[28])
Z([[6],[[7],[3,'maskData']],[3,'headerImage']])
Z([3,'https://p0.meituan.net/travelcube/18bdc8fa63115f55ef025182d058bbee126524.png'])
Z([[6],[[7],[3,'maskData']],[3,'redPacketContent']])
Z([3,'lxReport'])
Z([3,'red-packet-card'])
Z([[7],[3,'index']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'isNew']],[1,'1']])
Z([3,'https://p0.meituan.net/travelcube/b68d656c72bff5963bb42447bb4c62314536.png'])
Z([3,'red-packet-action'])
Z([[6],[[7],[3,'item']],[3,'contentUrl']])
Z([3,'red-packet-chop'])
Z([3,'https://p0.meituan.net/travelcube/f0b87e3e3a007e3a5b3737aa89e91af814423.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_4=true;
var x=['./mtpt-async/index-components/components/mt-flash-mask-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_4_1()
var x5=_v()
_(r,x5)
if(_oz(z,0,e,s,gg)){x5.wxVkey=1
var o6=_n('view')
_rz(z,o6,'class',1,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,2,e,s,gg)){f7.wxVkey=1
var h9=_mz(z,'navigator',['appId',3,'bindtap',1,'data-url',2,'path',3,'target',4,'url',5],[],e,s,gg)
var o0=_mz(z,'view',['animation',9,'class',1,'style',2],[],e,s,gg)
var oBB=_mz(z,'image',['class',12,'mode',1,'src',2],[],e,s,gg)
_(o0,oBB)
var cAB=_v()
_(o0,cAB)
if(_oz(z,15,e,s,gg)){cAB.wxVkey=1
var lCB=_n('view')
_rz(z,lCB,'class',16,e,s,gg)
var eFB=_v()
_(lCB,eFB)
var bGB=function(xIB,oHB,oJB,gg){
var cLB=_mz(z,'image',['class',18,'src',1],[],xIB,oHB,gg)
_(oJB,cLB)
return oJB
}
eFB.wxXCkey=4
_2z(z,17,bGB,e,s,gg,eFB,'item','index','')
var aDB=_v()
_(lCB,aDB)
if(_oz(z,20,e,s,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(lCB,tEB)
if(_oz(z,21,e,s,gg)){tEB.wxVkey=1
}
aDB.wxXCkey=1
tEB.wxXCkey=1
_(cAB,lCB)
}
cAB.wxXCkey=1
cAB.wxXCkey=3
_(h9,o0)
_(f7,h9)
}
var c8=_v()
_(o6,c8)
if(_oz(z,22,e,s,gg)){c8.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',23,e,s,gg)
var oNB=_mz(z,'image',['bindtap',24,'class',1,'src',2],[],e,s,gg)
_(hMB,oNB)
var cOB=_n('view')
_rz(z,cOB,'class',27,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,28,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'image',['bindtap',29,'data-lx',1,'data-target',2,'src',3],[],e,s,gg)
_(oPB,lQB)
}
else{oPB.wxVkey=2
var aRB=_n('image')
_rz(z,aRB,'src',33,e,s,gg)
_(oPB,aRB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
oPB.wxXCkey=3
_(hMB,cOB)
var tSB=_v()
_(hMB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_mz(z,'view',['bindtap',35,'class',1,'data-index',2],[],oVB,bUB,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,38,oVB,bUB,gg)){cZB.wxVkey=1
var h1B=_n('image')
_rz(z,h1B,'src',39,oVB,bUB,gg)
_(cZB,h1B)
}
var o2B=_n('view')
_rz(z,o2B,'class',40,oVB,bUB,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,41,oVB,bUB,gg)){c3B.wxVkey=1
}
else{c3B.wxVkey=2
var o4B=_mz(z,'image',['class',42,'src',1],[],oVB,bUB,gg)
_(c3B,o4B)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
_(fYB,o2B)
cZB.wxXCkey=1
cZB.wxXCkey=3
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=4
_2z(z,34,eTB,e,s,gg,tSB,'item','index','')
_(c8,hMB)
}
f7.wxXCkey=1
f7.wxXCkey=3
c8.wxXCkey=1
c8.wxXCkey=3
_(x5,o6)
}
x5.wxXCkey=1
x5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-components/components/mt-flash-mask-v2/index.wxml'] = [$gwx17_XC_4, './mtpt-async/index-components/components/mt-flash-mask-v2/index.wxml'];else __wxAppCode__['mtpt-async/index-components/components/mt-flash-mask-v2/index.wxml'] = $gwx17_XC_4( './mtpt-async/index-components/components/mt-flash-mask-v2/index.wxml' );
	;__wxRoute = "mtpt-async/index-components/components/mt-flash-mask-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-components/components/mt-flash-mask-v2/index.js";define("mtpt-async/index-components/components/mt-flash-mask-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r,i,n,o,s=require("../../../../@babel/runtime/helpers/slicedToArray"),c=t(require("../../../../npm/@analytics/wechat-sdk/lib/index.js")),u=t(require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),l=require("../../../../utils/find-page.js"),d=require("../../../../utils/guide-layer-status.js"),_=e(require("../../../../utils/pt-report.js")),m=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,p=require("../../utils/pre-fetch-data.js").prefetchFn,h="c_qan50600";function g(e){if(r&&"newUser"===r.trackType)if("trackClose"===e){var t={c_qan50600:{bid:"b_group_oriacaxe_mc",button_name:"关闭",is_select:-999}};c.default.setTagWithCtx(i,"group",t),c.default.moduleClick("b_group_oriacaxe_mc",{button_name:"关闭",is_select:-999})}else{var a={c_qan50600:{bid:"b_group_oriacaxe_mc",button_name:"立即参与",is_select:-999}};c.default.setTagWithCtx(i,"group",a),c.default.moduleClick("b_group_oriacaxe_mc",{button_name:"立即参与",is_select:-999})}else if("trackClose"===e)c.default.moduleClick("close",{title:r&&r.resourceId,exchange_resource_id:r&&r.resourceId,trace_id:r&&r.monitor&&r.monitor.eventTracking||-999});else{var n={};n[h]={bid:"b_ys42n3h1",title:r&&r.resourceName,label_num:r&&r.popTimes,exchange_resource_id:r&&r.resourceId},c.default.setTagWithCtx(i,"group",n),c.default.moduleClick("b_ys42n3h1",{title:r&&r.resourceName,label_num:r&&r.popTimes,exchange_resource_id:r&&r.resourceId})}}var f=function(e){var t={},a=e.indexOf("?"),r=e.substr(a+1);-1!==a&&r.split("&").forEach((function(e){var a=e.split("="),r=s(a,2),i=r[0],n=r[1];t[i]=n}));return t},b={animationImage:m.createAnimation({}),animationMask:m.createAnimation({}),show:function(){this.animationMask.translate(0).scale(1).step({duration:0}),this.animationImage.scale(1).step({duration:500}),n.setData({animationMaskData:this.animationMask.export(),animationImageData:this.animationImage.export()},(function(){null==_||_.reduceAction("flash_render",{type:"render",val:1}),n.hasTrackView||(r&&"newUser"===r.trackType?c.default.moduleView("b_group_oriacaxe_mv",{is_select:-999}):r&&2==r.maskType?(r.redPacketContent.forEach((function(e,t){c.default.moduleView("b_group_gt0774dr_mv",{exchange_resource_id:e.resourceId,item_index:t,play_type_id:e.playTypeId,button_name:"券"})})),c.default.moduleView("b_group_qnuyxwpq_mv",{exchange_resource_id:r.headerResourceId,button_name:"头图"})):r&&1==r.maskType&&c.default.moduleView("b_7xchtqrb",{label_num:r.popTimes,exchange_resource_id:r.resourceId}),n.hasTrackView=!0)}))},click:function(){var e=this;g("trackClick"),setTimeout((function(){e.close({noTrack:!(!r||"newUser"!==r.trackType)})}),500)},close:function(e){null==_||_.recordAction("aside_render",{type:"render"}),e&&e.noTrack||2===r.maskType||g("trackClose"),o&&o.canShowGuide&&u.default.emit(d.guideEventEunm.redPopRendered,o);var t=i||{},a=t.route,n=t.__route__;"index/pages/mt/mt"===(a||n)&&(u.default.emit(d.guideEventEunm.homeLayerRendered),u.default.emit("index_flashClosed"))}};Component({properties:{maskData:{type:Object,observer:function(){this.showMask()}},canMaskShow:{type:Boolean,value:!1},guideLayerData:{type:Object,observer:function(e){o=e}}},data:{maskData:null,searchHeight:0,closeTop:0,closeRight:0},attached:function(){this.hasTrackView=!1,n=this,i=(0,l.findPage)(this)},pageLifetimes:{show:function(){n=this,i=(0,l.findPage)(this),this.hasTrackView=!1}},methods:{onMaskClick:function(e){null==_||_.recordAction("flash_click",{type:"navigate"}),b.click();var t=[],a=(e.currentTarget&&e.currentTarget.dataset).url;if(a)for(var r=0;r<t.length;r+=1)a.includes(t[r])&&p(t[r],f(a))},onMaskClose:function(){null==_||_.recordAction("flash_close",{type:"func"}),b.close(),r&&2==r.maskType&&c.default.moduleClick("b_group_kfrqlotr_mc")},navigateTo:function(e){var t=e&&e.target&&e.target.dataset||{},n=t.target;if("header"==t.lx){var o={exchange_resource_id:r.headerResourceId,button_name:"头图"},s={};s[h]=a({bid:"b_group_qnuyxwpq_mc"},o),c.default.setTagWithCtx(i,"group",s),c.default.moduleClick("b_group_qnuyxwpq_mc",o)}n&&(b.close(),m.navigateTo({url:n}))},lxReport:function(e){var t=e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.index,n={exchange_resource_id:r.redPacketContent[t].resourceId,item_index:t,play_type_id:r.redPacketContent[t].playTypeId,button_name:"券"},o={};o[h]=a({bid:"b_group_gt0774dr_mc"},n),c.default.setTagWithCtx(i,"group",o),c.default.moduleClick("b_group_gt0774dr_mc",n);var s=r&&r.redPacketContent&&r.redPacketContent[t]&&r.redPacketContent[t].contentUrl;s&&(b.close(),m.navigateTo({url:s}))},showMask:function(){var e=this,t=this.properties,a=t.canMaskShow,i=t.maskData;if(r=i,this.setData({data:i}),a){var o=m.getSystemInfoSync(),s=o&&o.windowHeight,c=o&&o.screenHeight,u=o&&o.screenWidth,l=m.createSelectorQuery();l.select(".search-view").boundingClientRect(),l.exec((function(t){var a=t&&t[0]&&t[0].height||67;e.setData({searchHeight:a}),(s<568||c/u<1.54)&&e.setData({closeTop:2,closeRight:-50}),n=e,b.show()}))}}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-components/components/mt-flash-mask-v2/index.js'});require("mtpt-async/index-components/components/mt-flash-mask-v2/index.js");$gwx17_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_5 || [];
function gz$gwx17_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canMaskShow']])
Z(z[0])
Z([[7],[3,'guideLayerData']])
Z([[7],[3,'maskData']])
Z([[7],[3,'asideData']])
Z([[7],[3,'canAsideShow']])
Z(z[0])
Z([[7],[3,'showHalfAside']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_5=true;
var x=['./mtpt-async/index-components/red-packet-pop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_5_1()
var a6B=_n('view')
var t7B=_n('mt-flash-layer-v2')
_rz(z,t7B,'canMaskShow',0,e,s,gg)
_(a6B,t7B)
var e8B=_mz(z,'mt-flash-mask-v2',['canMaskShow',1,'guideLayerData',1,'maskData',2],[],e,s,gg)
_(a6B,e8B)
var b9B=_mz(z,'mt-flash-aside-v4',['asideActivityData',4,'canAsideShow',1,'canMaskShow',2,'showHalf',3],[],e,s,gg)
_(a6B,b9B)
_(r,a6B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-components/red-packet-pop/index.wxml'] = [$gwx17_XC_5, './mtpt-async/index-components/red-packet-pop/index.wxml'];else __wxAppCode__['mtpt-async/index-components/red-packet-pop/index.wxml'] = $gwx17_XC_5( './mtpt-async/index-components/red-packet-pop/index.wxml' );
	;__wxRoute = "mtpt-async/index-components/red-packet-pop/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-components/red-packet-pop/index.js";define("mtpt-async/index-components/red-packet-pop/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../utils/performance.js");Component({properties:{maskData:{type:Object},asideData:{type:Object},canMaskShow:{type:Boolean,value:!1},canAsideShow:{type:Boolean,value:!1},showHalfAside:{type:Boolean,value:!1},guideLayerData:{type:Object},loadStart:{type:Number}},lifetimes:{attached:function(){var t=this.properties.loadStart;e.homePerformance.addPoint({key:"pop-window-stat",step:"load-component",duration:t?Date.now()-t:0})}},data:{},methods:{}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-components/red-packet-pop/index.js'});require("mtpt-async/index-components/red-packet-pop/index.js");$gwx17_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_6 || [];
function gz$gwx17_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'width: 750rpx;'])
Z([3,'guide-arrow'])
Z([[7],[3,'arrowSrc']])
Z([a,[3,'top:'],[[7],[3,'arrowTop']],[3,'px;left:'],[[7],[3,'arrowLeft']],[3,'px;']])
Z([[7],[3,'imgUrl']])
Z([3,'clickImage'])
Z([a,[3,'common-image '],[[7],[3,'imageClass']]])
Z([a,z[3][1],[[7],[3,'boxTop']],[3,'px']])
Z([3,'guide-image'])
Z([3,'scaleToFill'])
Z(z[4])
Z([3,'height: 508rpx;'])
Z([3,'closeLayer'])
Z([3,'hot-area'])
Z([[7],[3,'pageSource']])
Z([3,'off-image'])
Z(z[9])
Z([3,'https://p0.meituan.net/travelcube/17397f800d1a523b9af3a5e46f0ef0f7306.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_6=true;
var x=['./mtpt-async/index-mine-components/guide-layer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_6_1()
var xAC=_n('view')
_rz(z,xAC,'style',0,e,s,gg)
var fCC=_mz(z,'image',['class',1,'src',1,'style',2],[],e,s,gg)
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,4,e,s,gg)){oBC.wxVkey=1
var cDC=_mz(z,'view',['catchtap',5,'class',1,'style',2],[],e,s,gg)
var hEC=_mz(z,'image',['class',8,'mode',1,'src',2,'style',3],[],e,s,gg)
_(cDC,hEC)
var oFC=_mz(z,'view',['catchtap',12,'class',1,'data-pagesource',2],[],e,s,gg)
var cGC=_mz(z,'image',['class',15,'mode',1,'src',2],[],e,s,gg)
_(oFC,cGC)
_(cDC,oFC)
_(oBC,cDC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
_(r,xAC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-mine-components/guide-layer/index.wxml'] = [$gwx17_XC_6, './mtpt-async/index-mine-components/guide-layer/index.wxml'];else __wxAppCode__['mtpt-async/index-mine-components/guide-layer/index.wxml'] = $gwx17_XC_6( './mtpt-async/index-mine-components/guide-layer/index.wxml' );
	;__wxRoute = "mtpt-async/index-mine-components/guide-layer/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-mine-components/guide-layer/index.js";define("mtpt-async/index-mine-components/guide-layer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),a=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),o=require("../../../utils/find-page.js"),g=require("../../../utils/guide-layer-status.js"),u=require("../../../utils/pt-report.js"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,c=require("../../../utils/lx.js"),d="left-image",s="right-image",p="center-image";Component({data:{height:0,width:0,left:0,top:0,boxTop:0,arrowTop:0,arrowLeft:0,imageClass:p},properties:{highLightObj:Object,pageSource:String,guideLayerData:Object},observers:{highLightObj:function(e){this.getRenderMsg(e,this.properties.pageSource,this.properties.guideLayerData)}},attached:function(){},methods:{getRenderMsg:function(e,i,t){var r=this,a=-1;if(Object.keys(e).length>0){var o,u,n,c=e.left,d=e.top,s=e.width,p=e.height,h=e.dataset,l=t||{},m=l.imgUrl,_=(l.traceId,this.getBoxHeight());switch(i){case g.guidePageSource.home:s+=8,c-=4,o=d+(p+=9)+26+12+11,u=d+p+12,n="https://p0.meituan.net/travelcube/ec3a65251e08be2dd7959759d4410fb3661.png",a=e.highLightIndex;break;case g.guidePageSource.mine:s+=7,p+=13,c-=3.5,o=(d-=2)-_-48,u=d-38,n="https://p0.meituan.net/travelcube/b1e847a2a2b7f228af9686ef5bddfaff638.png",a=h&&h.index}var f=this.needAdjustPositon(a,i),b=c+s/2-9;this.setData({left:c,top:d,width:s,height:p,dataset:h,boxTop:o,arrowLeft:b,arrowTop:u,imgUrl:m,arrowSrc:n,imageClass:f},(function(){r.reportLayerMV(i)}))}},needAdjustPositon:function(e,i){var t=[],r=[],a=p;return i===g.guidePageSource.mine?(t=[0,5],r=[4,9]):i===g.guidePageSource.home&&(t=[0,10],r=[4,14]),-1!==t.indexOf(e)?a=d:-1!==r.indexOf(e)&&(a=s),a},getBoxHeight:function(){var e=508;try{var i,t=getApp(),r=(i=t&&t.globalData.sysInfo?t.globalData.sysInfo:n.getSystemInfoSync())&&i.screenWidth;r&&375!==r&&(e=e*r/375)}catch(e){}return e/2},clickIcon:function(){var e,r,d="",s=this.getKingkongValLab(this.properties.pageSource),p=(this.properties.highLightObj||{}).dataset,h=this.getValLab(this.properties.pageSource),l=(0,o.findPage)(this);if(this.properties.pageSource===g.guidePageSource.mine){(0,u.recordAction)("mine_guide_icon_click",{type:"navigate"});var m=((p||{}).param||{}).target;this.closeLayer(g.guidePageSource.mine),r="b_group_mgydiftl_mc",e="b_group_gfcuvo1y_mc",d="c_a3br2oqo",n.navigateTo({url:m})}else if(this.properties.pageSource===g.guidePageSource.home){(0,u.recordAction)("index_guide_icon_click",{type:"navigate"});var _=(p||{}).target;this.closeLayer(g.guidePageSource.home),r="b_group_1doxsn6l_mc",e="b_ws82nw3u",d="c_qan50600",n.navigateTo({url:_})}a.lxSDK.setTagWithCtx(l,"group",i({},d,t({bid:e},s))),c.moduleClick(e,s,{cid:d}),c.moduleClick(r,h,{cid:"c_group_n8xclm5l"})},clickImage:function(){var e,i;if(this.properties.pageSource===g.guidePageSource.mine){(0,u.recordAction)("mine_guide_image_click",{type:"navigate"});var t=(this.properties.guideLayerData||{}).targetUrl;this.closeLayer(g.guidePageSource.mine),i="b_group_0yhru3wn_mc",e="c_a3br2oqo",n.navigateTo({url:t})}else if(this.properties.pageSource===g.guidePageSource.home){(0,u.recordAction)("index_guide_image_click",{type:"navigate"}),i="b_group_4sqi23sa_mc",e="c_qan50600",this.closeLayer(g.guidePageSource.home);var r=(this.properties.guideLayerData||{}).targetUrl;n.navigateTo({url:r})}var o=this.getValLab(this.properties.pageSource);a.lxSDK.moduleClick(i,o,{cid:e})},closeLayer:function(e){var i,t,a=!0,o=e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.pagesource;switch(o||(a=!1,o=e),o){case g.guidePageSource.mine:t="b_group_ksk8byku_mc",i="c_a3br2oqo",r.default.emit(g.guideEventEunm.refreshMineLayer,!1),r.default.emit(g.guideEventEunm.mineLayerRendered);break;case g.guidePageSource.home:t="b_group_5e1qwvug_mc",i="c_qan50600",r.default.emit(g.guideEventEunm.refreshHomeLayer,!1),r.default.emit(g.guideEventEunm.homeLayerRendered)}var u=this.getValLab(o);a&&c.moduleClick(t,u,{cid:i})},getValLab:function(e){var i=this.data.highLightObj,t=this.data.guideLayerData,r=t.traceId,a=t.resourceIdForGuide,o={};if(e===g.guidePageSource.home){var u=i||{},n=u.highLightIndex,c=u.materialMap||{};o={exchange_resource_id:a,icon_id:c.cateId,icon_title:c.name,item_index:n,trace_id:r}}else if(e===g.guidePageSource.mine){var d=(i&&i.dataset||{}).param||{};o={exchange_resource_id:a,icon_title:d.text,item_index:d.index,trace_id:r}}return o},getKingkongValLab:function(e){var i={},t=this.data.highLightObj,r=this.data.guideLayerData.resourceIdForGuide,a=getApp();if(e===g.guidePageSource.home){var o=t||{},u=o.highLightIndex,n=o.materialMap||{};i={exchange_resource_id:r,icon_id:n.cateId,title:n.name,index:u,offset:0,line_count:n.firstScreenNum||2,page_type:a.globalData.displayScene||0}}else if(e===g.guidePageSource.mine){var c=(t&&t.dataset||{}).param||{};i={exchange_resource_id:r,title:c.text,index:c.index,offset:0}}return i},reportLayerMV:function(e){var i="",t="",r="",o=this.getValLab(e);e===g.guidePageSource.home?(i="b_group_4sqi23sa_mv",t="b_group_1doxsn6l_mv",r="c_qan50600"):e===g.guidePageSource.mine&&(i="b_group_0yhru3wn_mv",t="b_group_mgydiftl_mv",r="c_a3br2oqo"),a.lxSDK.moduleView(i,o,{cid:r}),a.lxSDK.moduleView(t,o,{cid:"c_group_n8xclm5l"})}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-mine-components/guide-layer/index.js'});require("mtpt-async/index-mine-components/guide-layer/index.js");$gwx17_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_7 || [];
function gz$gwx17_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_7=true;
var x=['./mtpt-async/index-mine-components/mine-aside/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_7_1()
var lIC=_n('mine-mt-flash-aside-v4')
_(r,lIC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-mine-components/mine-aside/index.wxml'] = [$gwx17_XC_7, './mtpt-async/index-mine-components/mine-aside/index.wxml'];else __wxAppCode__['mtpt-async/index-mine-components/mine-aside/index.wxml'] = $gwx17_XC_7( './mtpt-async/index-mine-components/mine-aside/index.wxml' );
	;__wxRoute = "mtpt-async/index-mine-components/mine-aside/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-mine-components/mine-aside/index.js";define("mtpt-async/index-mine-components/mine-aside/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,i=t(require("../../../npm/@mtfe/mt-weapp-city/index.js")),a=e(require("../../../store.js")),n=t(require("../../../utils/pt-report.js")),o=require("../../index-components/utils/gaea-request-v2.js").getAsideData,r=require("../../../utils/util.js").throttle;Component({data:{},attached:function(){var e=0;a.default.register({state:{canMineAsideShow:!1,asideData:null}});var t=getCurrentPages(),s=t[t.length-1]||{},u=s.onPageScroll;function l(e){o(e).then((function(e){setTimeout((function(){!function(e){if(e){var t=e.aside;a.default.state.asideData=t,t&&t.materialMap&&t.materialMap.imageUrl&&(n&&n.recordAction("aside_render",{type:"render"}),a.default.state.canMineAsideShow=!0,a.default.commit("showAside"))}}({aside:e})}),200)}))}s.onPageScroll=function(e){u&&u.call(this,e);var t=null==e?void 0:e.scrollTop;r(t&&t>0?a.default.commit("showHalfAside"):a.default.commit("showAside"))},i.getCityInfo().then((function(t){console.log("mine-aside-citySDK.getCityInfo"),e=t.id,a.default.state.canMineAsideShow=!1,setTimeout((function(){a.default.commit("hideAside")}),200),l(t.id)}));var d=s.onShow;s.onShow=function(t){d&&d.call(this,t),e&&i.getCityInfo().then((function(t){var i=t.id;e!==i&&(e=i,a.default.state.canMineAsideShow=!1,a.default.commit("hideAside"),l(i))}))}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-mine-components/mine-aside/index.js'});require("mtpt-async/index-mine-components/mine-aside/index.js");$gwx17_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_8 || [];
function gz$gwx17_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'renderData']],[[2,'>'],[[6],[[7],[3,'renderData']],[3,'length']],[1,0]]],[[7],[3,'isComponentShow']]])
Z([1,true])
Z([3,'swiperChange'])
Z([[7],[3,'circular']])
Z([3,'card-swiper'])
Z([[7],[3,'duration']])
Z([[7],[3,'interval']])
Z([[7],[3,'vertical']])
Z([3,'orderIndex'])
Z([3,'orderItem'])
Z([[7],[3,'renderData']])
Z([[2,'!'],[[6],[[7],[3,'orderItem']],[3,'hideCard']]])
Z([3,'clickOrderCard'])
Z([3,'card'])
Z([[7],[3,'orderIndex']])
Z([[6],[[7],[3,'orderItem']],[3,'orderDetail']])
Z([3,'card-image'])
Z([[6],[[7],[3,'orderItem']],[3,'orderPic']])
Z(z[16])
Z([3,'scaleToFill'])
Z(z[17])
Z(z[16])
Z(z[19])
Z([[7],[3,'imageUrl']])
Z([[6],[[7],[3,'orderItem']],[3,'descPrefix']])
Z([3,'card-time'])
Z([[6],[[7],[3,'orderItem']],[3,'descMiddle']])
Z([[6],[[7],[3,'orderItem']],[3,'descSuffix']])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'orderItem']],[3,'opType']],[1,0]],[[6],[[7],[3,'orderItem']],[3,'button']]],[[6],[[6],[[7],[3,'orderItem']],[3,'button']],[3,'text']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'orderItem']],[3,'opType']],[1,1]],[[6],[[7],[3,'orderItem']],[3,'pickInfo']]],[[6],[[6],[[7],[3,'orderItem']],[3,'pickInfo']],[3,'pickDesc']]],[[6],[[6],[[7],[3,'orderItem']],[3,'pickInfo']],[3,'pickCode']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'orderItem']],[3,'opType']],[1,2]],[[6],[[7],[3,'orderItem']],[3,'shipInfo']]],[[6],[[6],[[7],[3,'orderItem']],[3,'shipInfo']],[3,'shipDescPrefix']]])
Z([3,'meal-status'])
Z([[6],[[6],[[7],[3,'orderItem']],[3,'shipInfo']],[3,'shipDescMiddle']])
Z([[6],[[6],[[7],[3,'orderItem']],[3,'shipInfo']],[3,'shipDescSuffix']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_8=true;
var x=['./mtpt-async/index-mine-components/mine-order-status-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_8_1()
var tKC=_v()
_(r,tKC)
if(_oz(z,0,e,s,gg)){tKC.wxVkey=1
var eLC=_mz(z,'swiper',['autoplay',1,'bindchange',1,'circular',2,'class',3,'duration',4,'interval',5,'vertical',6],[],e,s,gg)
var bMC=_v()
_(eLC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_v()
_(fQC,hSC)
if(_oz(z,11,oPC,xOC,gg)){hSC.wxVkey=1
var oTC=_mz(z,'view',['catchtap',12,'class',1,'data-index',2,'data-jumpurl',3],[],oPC,xOC,gg)
var lWC=_n('view')
_rz(z,lWC,'class',16,oPC,xOC,gg)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,17,oPC,xOC,gg)){aXC.wxVkey=1
var tYC=_mz(z,'image',['class',18,'mode',1,'src',2],[],oPC,xOC,gg)
_(aXC,tYC)
}
else{aXC.wxVkey=2
var eZC=_mz(z,'image',['class',21,'mode',1,'src',2],[],oPC,xOC,gg)
_(aXC,eZC)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
aXC.wxXCkey=3
_(oTC,lWC)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,24,oPC,xOC,gg)){cUC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',25,oPC,xOC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,26,oPC,xOC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,27,oPC,xOC,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(cUC,b1C)
}
var oVC=_v()
_(oTC,oVC)
if(_oz(z,28,oPC,xOC,gg)){oVC.wxVkey=1
}
else if(_oz(z,29,oPC,xOC,gg)){oVC.wxVkey=2
}
else if(_oz(z,30,oPC,xOC,gg)){oVC.wxVkey=3
var o4C=_n('view')
_rz(z,o4C,'class',31,oPC,xOC,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,32,oPC,xOC,gg)){f5C.wxVkey=1
}
var c6C=_v()
_(o4C,c6C)
if(_oz(z,33,oPC,xOC,gg)){c6C.wxVkey=1
}
f5C.wxXCkey=1
c6C.wxXCkey=1
_(oVC,o4C)
}
cUC.wxXCkey=1
oVC.wxXCkey=1
_(hSC,oTC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
return fQC
}
bMC.wxXCkey=4
_2z(z,10,oNC,e,s,gg,bMC,'orderItem','orderIndex','')
_(tKC,eLC)
}
tKC.wxXCkey=1
tKC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-mine-components/mine-order-status-card/index.wxml'] = [$gwx17_XC_8, './mtpt-async/index-mine-components/mine-order-status-card/index.wxml'];else __wxAppCode__['mtpt-async/index-mine-components/mine-order-status-card/index.wxml'] = $gwx17_XC_8( './mtpt-async/index-mine-components/mine-order-status-card/index.wxml' );
	;__wxRoute = "mtpt-async/index-mine-components/mine-order-status-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-mine-components/mine-order-status-card/index.js";define("mtpt-async/index-mine-components/mine-order-status-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../@babel/runtime/helpers/defineProperty"),a=t(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),i=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,n=require("../../../utils/guide-layer-status.js"),o=n.guideEventEunm,s=n.mineCompsEnum,u=require("../../../config.js").orderStatusCardApi,c=getApp();Component({data:{imageUrl:"http://p1.meituan.net/scarlett/a4b423a935bfc720d82608ca4287e8f46197.png",vertical:!0,autoplay:!1,circular:!0,interval:4e3,duration:1e3,renderData:[],isComponentShow:!0},lifetimes:{attached:function(){var t=this;this.reportedObj={},this.clickedOrderIds=[],c&&c.globalData&&c.globalData.token?this.getOrderCardData():setTimeout((function(){t.reportCardRendered()}),800)}},pageLifetimes:{show:function(){var t=this;c&&c.globalData&&c.globalData.token?this.getOrderCardData():this.setData({renderData:null},(function(){setTimeout((function(){t.reportCardRendered()}),800)})),this.reportedObj={},this.setData({autoplay:!0})},hide:function(){this.setData({autoplay:!1})}},methods:{getOrderCardData:function(){var t=this;return this._fetchOrderProm||(this._fetchOrderProm=(c.globalData.location?t.getOrderCardDataWithLoc(c.globalData.location):i.citySDK.getLocation().then((function(e){return t.getOrderCardDataWithLoc(e)})).catch((function(t){console.log(t)}))).catch((function(){t._fetchOrderProm=null})).then((function(){t._fetchOrderProm=null}))),this._fetchOrderProm},getOrderCardDataWithLoc:function(t){var e=this;return i.apiSDK.request({method:"GET",url:u,header:{token:c&&c.globalData.token},query:{version:c.globalData.version||"8.39.103",lat:t&&t.latitude,lng:t&&t.longitude}}).then((function(t){t&&t.data&&0===t.data.code&&t.data.data&&t.data.data.length>0?(e.setData({isComponentShow:!0}),e.setOrderCardData(t.data.data)):e.setData({isComponentShow:!1},(function(){e.reportCardRendered()}))})).catch((function(t){console.log("getOrderStatusData failed",t),e.setData({isComponentShow:!1},(function(){e.reportCardRendered()}))}))},setOrderCardData:function(t){var e=this,r=t.filter((function(t){return t.statusDesc&&t.statusDesc.length>0&&null!==t.source&&""!==t.source&&null!==t.orderTime&&""!==t.orderTime&&null!==t.orderDetail&&""!==t.orderDetail&&null!==t.status&&""!==t.status})).filter((function(t){return t.orderId&&e.clickedOrderIds&&!e.clickedOrderIds.includes(t.orderId)})).map((function(t){return t.statusDesc&&(t.statusDesc=t.statusDesc.replace(/\s*/g,"")),t&&t.status&&t.shipInfo&&t.shipInfo.shipDescPrefix&&t.shipInfo.shipDescMiddle&&t.shipInfo.shipDescMiddle.includes("km")&&(t.shipInfo.shipDescMiddle=" ".concat(t.shipInfo.shipDescMiddle)),t}));this.orderCardData=r,this.setData({renderData:r},(function(){e.reportCardRendered(),e.reportLxView()}))},clickOrderCard:function(t){var e=t&&t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.jumpurl;this.reportLxClick(t),d.navigateTo({url:e})},clickOrderButton:function(t){var e=this,r=t&&t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.buttonurl,a=t&&t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.index,i=(this.orderCardData&&this.orderCardData[a]||{}).orderId;this.reportLxClick(t,"button"),d.navigateTo({url:r,success:function(){i&&e.clickedOrderIds&&e.clickedOrderIds.push(i)}})},reportLxView:function(t){var e=t&&t.detail&&t.detail.current||0;if(this.orderCardData.length){var a=this.orderCardData&&this.orderCardData[e]||{},d=a.orderId,n=a.statusDesc,o=a.source;this.reportedObj&&!this.reportedObj[e]&&(this.reportedObj=Object.assign(this.reportedObj,r({},e,!0)),i.lxSDK.moduleView("b_group_bajlpd4g_mv",{bu:o,index:e,order_id:d,order_status:n,title:"订单卡片"},{cid:"c_a3br2oqo"}))}},swiperChange:function(t){var e=t&&t.detail&&t.detail.current;this.setData({swiperCurrent:e}),this.reportedObj&&!this.reportedObj[e]&&this.reportLxView(t)},reportLxClick:function(t,r){var a="b_group_bajlpd4g_mc",d=t&&t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.index,n=this.orderCardData&&this.orderCardData[d]||{},o=n.orderId,s=n.statusDesc,u=n.button,c={bu:n.source,button_name:"button"===r&&u&&u.text?u.text:"卡片整体",index:d,order_id:o,order_status:s,title:"订单卡片"},l={};l.c_a3br2oqo=e({bid:a},c);var h=getCurrentPages(),p=h[h.length-1];i.lxSDK.setTagWithCtx(p,"group",l),i.lxSDK.moduleClick(a,c,{cid:"c_a3br2oqo"})},reportCardRendered:function(){a.default.emit(o.minePageRendered,s.orderStatusComp)}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-mine-components/mine-order-status-card/index.js'});require("mtpt-async/index-mine-components/mine-order-status-card/index.js");$gwx17_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_9 || [];
function gz$gwx17_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner-wrap'])
Z([[7],[3,'autoplay']])
Z([3,'swiperChange'])
Z([[7],[3,'circular']])
Z([3,'banner-swiper'])
Z([[7],[3,'duration']])
Z([[7],[3,'indicatorActiveColor']])
Z([[7],[3,'indicatorColor']])
Z([[7],[3,'indicatorDots']])
Z([[7],[3,'interval']])
Z([[7],[3,'vertical']])
Z([[7],[3,'bannerDatas']])
Z([3,'banner-swiper-item'])
Z([[6],[[7],[3,'item']],[3,'appId']])
Z([3,'banner-image'])
Z([[6],[[7],[3,'item']],[3,'imgUrl']])
Z([3,'gotoDetail'])
Z(z[14])
Z([[7],[3,'item']])
Z(z[15])
Z([[2,'&&'],[[7],[3,'bannerDatas']],[[2,'>'],[[6],[[7],[3,'bannerDatas']],[3,'length']],[1,1]]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_9=true;
var x=['./mtpt-async/index-mine-components/mine-swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_9_1()
var o8C=_n('view')
_rz(z,o8C,'class',0,e,s,gg)
var o0C=_mz(z,'swiper',['autoplay',1,'bindchange',1,'circular',2,'class',3,'duration',4,'indicatorActiveColor',5,'indicatorColor',6,'indicatorDots',7,'interval',8,'vertical',9],[],e,s,gg)
var lAD=_v()
_(o0C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_n('swiper-item')
_rz(z,xGD,'class',12,eDD,tCD,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,13,eDD,tCD,gg)){oHD.wxVkey=1
var fID=_mz(z,'image',['class',14,'src',1],[],eDD,tCD,gg)
_(oHD,fID)
}
else{oHD.wxVkey=2
var cJD=_mz(z,'image',['bindtap',16,'class',1,'data-param',2,'src',3],[],eDD,tCD,gg)
_(oHD,cJD)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
oHD.wxXCkey=3
_(bED,xGD)
return bED
}
lAD.wxXCkey=4
_2z(z,11,aBD,e,s,gg,lAD,'item','index','')
_(o8C,o0C)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,20,e,s,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-mine-components/mine-swiper/index.wxml'] = [$gwx17_XC_9, './mtpt-async/index-mine-components/mine-swiper/index.wxml'];else __wxAppCode__['mtpt-async/index-mine-components/mine-swiper/index.wxml'] = $gwx17_XC_9( './mtpt-async/index-mine-components/mine-swiper/index.wxml' );
	;__wxRoute = "mtpt-async/index-mine-components/mine-swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-mine-components/mine-swiper/index.js";define("mtpt-async/index-mine-components/mine-swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),a=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),r=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),i=require("../../../utils/guide-layer-status.js"),n=require("../../../utils/load-sub-package.js"),s=require("../../../utils/pt-report.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,u=require("../../../utils/raptor-click-keys.js").mineSwiperClick,p=getApp();Component({data:{bannerDatas:[],vertical:!1,autoplay:!1,circular:!0,interval:3e3,duration:300,indicatorDots:!1,indicatorColor:"rgba(255,255,255,0.35)",indicatorActiveColor:"#FFFFFF",swiperObj:{},swiperCurrent:0},properties:{bannerData:Array},observers:{bannerData:function(e){var t=!!(e&&e.length>0);this.setData({bannerDatas:e,autoplay:t},(function(){a.default.emit(i.guideEventEunm.minePageRendered,i.mineCompsEnum.mineSwiperComp)}))}},lifetimes:{attached:function(){this.reportLxView(),(0,n.reportComponentMounted)("mtpt-async","index/pages/mine/mine","mine-swiper")}},pageLifetimes:{show:function(){var e=!!(this.data.bannerDatas&&this.data.bannerDatas.length>0);this.setData({autoplay:e,swiperObj:{}})},hide:function(){this.setData({autoplay:!1})}},methods:{reportLxView:function(e){var a=e&&e.detail&&e.detail.current||0,i={index:a,exchange_resource_id:this.data.bannerDatas&&this.data.bannerDatas[a]&&this.data.bannerDatas[a].resourceId||""};if(this.data.swiperObj&&!this.data.swiperObj[a]){var n=Object.assign(this.data.swiperObj,t({},a,!0));this.setData({swiperObj:n}),console.log("swiper",i),r.lxSDK.moduleView("b_group_omwwb8co_mv",i,{cid:"c_a3br2oqo"})}},swiperChange:function(e){this.setData({swiperCurrent:e&&e.detail&&e.detail.current}),this.reportLxView(e)},gotoDetail:function(e){var t=e&&e.target&&e.target.dataset&&e.target.dataset.param;if(t){var a=t.index,i=t.resourceId,n=t.needLogin,d=t.target,c={};c.c_a3br2oqo={index:a,bid:"b_group_omwwb8co_mc",exchange_resource_id:i||"-999"};var l=getCurrentPages(),m=l[l.length-1];r.lxSDK.setTagWithCtx(m,"group",c),r.lxSDK.moduleClick("b_group_omwwb8co_mc",{index:a,exchange_resource_id:i||"-999"}),(0,s.recordAction)(u,{type:"navigate"}),n?p.login((function(){o.navigateTo({url:d})})):o.navigateTo({url:d})}}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-mine-components/mine-swiper/index.js'});require("mtpt-async/index-mine-components/mine-swiper/index.js");$gwx17_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_10 || [];
function gz$gwx17_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'appId']],[[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'showHalfApp']]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'wxAppType']],[1,'2']]]])
Z([[6],[[7],[3,'item']],[3,'appId']])
Z([3,'onClickCard'])
Z([a,[3,'service-item-other '],[[2,'?:'],[[12],[[6],[[7],[3,'comMargin']],[3,'hasMargin']],[[5],[[6],[[7],[3,'item']],[3,'index']]]],[1,''],[1,'service-item-other-span']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'sourceFrom']],[1,'activity']],[1,'service-activity-icon'],[1,'service-recommend-icon']]])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'extraData']])
Z([[6],[[7],[3,'item']],[3,'path']])
Z([3,'miniProgram'])
Z([[6],[[7],[3,'item']],[3,'target']])
Z([3,'release'])
Z([3,'service-item-other-image'])
Z([3,'68'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'markUrl']])
Z([3,'nav-icon-image-other'])
Z([3,'heightFix'])
Z(z[17])
Z([a,z[4][1],z[4][2],z[4][3],z[4][4]])
Z(z[5])
Z(z[6])
Z([3,'submit'])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[13])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[17])
Z([[2,'&&'],[[7],[3,'services']],[[6],[[7],[3,'services']],[3,'length']]])
Z([3,'submitHandler'])
Z([3,'customform form-view'])
Z([3,'true'])
Z([[2,'<='],[[6],[[7],[3,'services']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'services']],[1,0]])
Z([3,'index'])
Z([[8],'item',[[7],[3,'item']]])
Z(z[0])
Z([3,'servicesAnimationFinish'])
Z([3,'servicesSwiperChange'])
Z([3,'transition'])
Z([3,'swiper-box'])
Z([[7],[3,'servicesSwiperCurrent']])
Z(z[47])
Z([3,'services'])
Z([3,'250'])
Z([3,'offset'])
Z([3,'nav'])
Z([[7],[3,'services']])
Z(z[51])
Z([[7],[3,'nav']])
Z(z[0])
Z(z[41])
Z(z[0])
Z([[7],[3,'showGuideLayer']])
Z([[7],[3,'guideLayerData']])
Z([[7],[3,'highLightObj']])
Z([3,'mine'])
Z([[7],[3,'isShowNovelComp']])
Z([[2,'&&'],[[7],[3,'recommands']],[[6],[[7],[3,'recommands']],[3,'length']]])
Z(z[35])
Z(z[36])
Z(z[37])
Z([[2,'<='],[[6],[[7],[3,'recommands']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'recommands']],[1,0]])
Z(z[40])
Z(z[41])
Z(z[0])
Z([3,'recommandAnimationFinish'])
Z([3,'recommandSwiperChange'])
Z(z[45])
Z(z[46])
Z([[7],[3,'recommandsSwiperCurrent']])
Z(z[77])
Z([3,'recommands'])
Z(z[50])
Z(z[51])
Z(z[52])
Z([[7],[3,'recommands']])
Z(z[51])
Z(z[55])
Z(z[0])
Z(z[41])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_10=true;
var x=['./mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml'];d_[x[0]]={}
d_[x[0]]["item"]=function(e,s,r,gg){
var z=gz$gwx17_XC_10_1()
var b=x[0]+':item'
r.wxVkey=b
gg.f=$gdc(f_["./mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'navigator',['appId',2,'bindtap',1,'class',2,'data-index',3,'data-param',4,'extraData',5,'path',6,'target',7,'url',8,'version',9],[],e,s,gg)
var fE=_mz(z,'image',['class',12,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,17,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'image',['class',18,'mode',1,'src',2],[],e,s,gg)
_(oD,cF)
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
else{oB.wxVkey=2
var hG=_mz(z,'button',['class',21,'data-index',1,'data-param',2,'formType',3],[],e,s,gg)
var cI=_mz(z,'image',['class',25,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,30,e,s,gg)){oH.wxVkey=1
var oJ=_mz(z,'image',['class',31,'mode',1,'src',2],[],e,s,gg)
_(oH,oJ)
}
oH.wxXCkey=1
oH.wxXCkey=3
_(oB,hG)
}
oB.wxXCkey=1
oB.wxXCkey=3
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_10_1()
var oLD=_v()
_(r,oLD)
if(_oz(z,34,e,s,gg)){oLD.wxVkey=1
var aPD=_mz(z,'form',['bindsubmit',35,'class',1,'reportSubmit',2],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,38,e,s,gg)){tQD.wxVkey=1
var eRD=_v()
_(tQD,eRD)
var bSD=function(xUD,oTD,oVD,gg){
var cXD=_v()
_(oVD,cXD)
var hYD=_oz(z,42,xUD,oTD,gg)
var oZD=_gd(x[0],hYD,e_,d_)
if(oZD){
var c1D=_1z(z,41,xUD,oTD,gg) || {}
var cur_globalf=gg.f
cXD.wxXCkey=3
oZD(c1D,c1D,cXD,gg)
gg.f=cur_globalf
}
else _w(hYD,x[0],1,1673)
return oVD
}
eRD.wxXCkey=2
_2z(z,39,bSD,e,s,gg,eRD,'item','index','index')
}
else{tQD.wxVkey=2
var o2D=_mz(z,'swiper',['bindanimationfinish',43,'bindchange',1,'bindtransition',2,'class',3,'current',4,'data-index',5,'data-name',6,'duration',7],[],e,s,gg)
var l3D=_v()
_(o2D,l3D)
var a4D=function(e6D,t5D,b7D,gg){
var x9D=_v()
_(b7D,x9D)
var o0D=function(cBE,fAE,hCE,gg){
var cEE=_v()
_(hCE,cEE)
var oFE=_oz(z,58,cBE,fAE,gg)
var lGE=_gd(x[0],oFE,e_,d_)
if(lGE){
var aHE=_1z(z,57,cBE,fAE,gg) || {}
var cur_globalf=gg.f
cEE.wxXCkey=3
lGE(aHE,aHE,cEE,gg)
gg.f=cur_globalf
}
else _w(oFE,x[0],1,2218)
return hCE
}
x9D.wxXCkey=2
_2z(z,55,o0D,e6D,t5D,gg,x9D,'item','index','item')
return b7D
}
l3D.wxXCkey=2
_2z(z,53,a4D,e,s,gg,l3D,'nav','offset','offset')
_(tQD,o2D)
}
tQD.wxXCkey=1
_(oLD,aPD)
}
var cMD=_v()
_(r,cMD)
if(_oz(z,59,e,s,gg)){cMD.wxVkey=1
var tIE=_mz(z,'mine-guide-layer',['guideLayerData',60,'highLightObj',1,'pageSource',2],[],e,s,gg)
_(cMD,tIE)
}
var oND=_v()
_(r,oND)
if(_oz(z,63,e,s,gg)){oND.wxVkey=1
var eJE=_n('novel-mine')
_(oND,eJE)
}
var lOD=_v()
_(r,lOD)
if(_oz(z,64,e,s,gg)){lOD.wxVkey=1
var bKE=_mz(z,'form',['bindsubmit',65,'class',1,'reportSubmit',2],[],e,s,gg)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,68,e,s,gg)){oLE.wxVkey=1
var xME=_v()
_(oLE,xME)
var oNE=function(cPE,fOE,hQE,gg){
var cSE=_v()
_(hQE,cSE)
var oTE=_oz(z,72,cPE,fOE,gg)
var lUE=_gd(x[0],oTE,e_,d_)
if(lUE){
var aVE=_1z(z,71,cPE,fOE,gg) || {}
var cur_globalf=gg.f
cSE.wxXCkey=3
lUE(aVE,aVE,cSE,gg)
gg.f=cur_globalf
}
else _w(oTE,x[0],1,3127)
return hQE
}
xME.wxXCkey=2
_2z(z,69,oNE,e,s,gg,xME,'item','index','index')
}
else{oLE.wxVkey=2
var tWE=_mz(z,'swiper',['bindanimationfinish',73,'bindchange',1,'bindtransition',2,'class',3,'current',4,'data-index',5,'data-name',6,'duration',7],[],e,s,gg)
var eXE=_v()
_(tWE,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_v()
_(o2E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_v()
_(o8E,a0E)
var tAF=_oz(z,88,c7E,o6E,gg)
var eBF=_gd(x[0],tAF,e_,d_)
if(eBF){
var bCF=_1z(z,87,c7E,o6E,gg) || {}
var cur_globalf=gg.f
a0E.wxXCkey=3
eBF(bCF,bCF,a0E,gg)
gg.f=cur_globalf
}
else _w(tAF,x[0],1,3682)
return o8E
}
c4E.wxXCkey=2
_2z(z,85,h5E,x1E,oZE,gg,c4E,'item','index','item')
return o2E
}
eXE.wxXCkey=2
_2z(z,83,bYE,e,s,gg,eXE,'nav','offset','offset')
_(oLE,tWE)
}
oLE.wxXCkey=1
_(lOD,bKE)
}
oLD.wxXCkey=1
cMD.wxXCkey=1
cMD.wxXCkey=3
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml'] = [$gwx17_XC_10, './mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml'];else __wxAppCode__['mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml'] = $gwx17_XC_10( './mtpt-async/index-mine-components/mt-mine-card-other-v2/index.wxml' );
	;__wxRoute = "mtpt-async/index-mine-components/mt-mine-card-other-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/index-mine-components/mt-mine-card-other-v2/index.js";define("mtpt-async/index-mine-components/mt-mine-card-other-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/defineProperty"),r=require("../../../@babel/runtime/helpers/objectSpread2"),i=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),a=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),s=require("../../../utils/load-sub-package.js"),n=require("../../../utils/pt-report.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,c=require("../../../utils/raptor-click-keys.js"),d=c.mineActivityClick,m=c.mineRecommandClick,l=require("../../../utils/guide-layer-status.js"),u=l.getGuideLayerStatus,h=l.guideEventEunm,p=l.guidePageSource,f=l.mineCompList,g=l.mineCompsEnum,v=l.setGuideLayerStatus,S=getApp();S.globalData.randomCheckCount=0,Component({data:{services:[],recommands:[],recommandsSwiperCurrent:0,recommandsTransitionStatus:!1,recSliderLeft:0,recommandsSliderOffset:0,servicesSwiperCurrent:0,servicesTransitionStatus:!1,serSliderLeft:0,servicesSliderOffset:0,isShowNovelComp:!1,highLightObj:{}},properties:{service:Array,recommandData:Array,guideLayerData:Object,showGuideLayer:Boolean},observers:{service:function(e){var t=this;this.serviceReport=[],"libShowHalf"in this||(this.libShowHalf=this.getHalfStatus());for(var r=0;r<e.length;r++){var a=e[r];a&&a.appId&&"2"===a.wxAppType?this.libShowHalf&&(a.showHalfApp=!0):a.showHalfApp=!1}var s=this.arrayResolve(10,e);this.setData({services:s},(function(){i.default.emit(h.minePageRendered,g.gameKingkongComp),t.setData({servicesSwiperCurrent:0,serSliderLeft:0,servicesSliderOffset:0}),t.reportMV({sourceFrom:"services"})}));var n=s.length;if(n>1){this.servicesSliderOffsets=[0];for(var o=40/(n-1),c=0;c<n-1;c++)this.servicesSliderOffsets.push(o),o+=40/(n-1)}},recommandData:function(e){var t=this;this.recommandReport=[],"libShowHalf"in this||(this.libShowHalf=this.getHalfStatus());for(var r=0;r<e.length;r++){var i=e[r];i&&i.appId&&"2"===i.wxAppType?this.libShowHalf&&(i.showHalfApp=!0):i.showHalfApp=!1}var a=this.arrayResolve(10,e);this.setData({recommands:a},(function(){t.setData({recommandsSwiperCurrent:0,recSliderLeft:0,recommandsSliderOffset:0}),t.reportMV({sourceFrom:"recommands"})}));var s=a.length;if(s>1){this.recommandsSliderOffsets=[0];for(var n=40/(s-1),o=0;o<s-1;o++)this.recommandsSliderOffsets.push(n),n+=40/(s-1)}}},attached:function(){var e=this;i.default.on(h.minePageRendered,(function(t){return e.onCompRendered(t)})),this.libShowHalf=this.getHalfStatus(),this.init(),this.recommandReport=[],this.serviceReport=[],this.servicesObserve=null,this.commandsObserve=null,(0,s.reportComponentMounted)("mtpt-async","index/pages/mine/mine","mine-other-card")},detached:function(){i.default.off(h.minePageRendered),this.servicesObserve&&this.servicesObserve.disconnect(),this.commandsObserve&&this.commandsObserve.disconnect()},pageLifetimes:{show:function(){this.recommandReport=[],this.serviceReport=[],this.reportMV({sourceFrom:"services"}),this.reportMV({sourceFrom:"recommands"})}},methods:{init:function(){var e=(S&&S.globalData&&S.globalData.sysInfo||o.getSystemInfoSync()||{}).SDKVersion,t=this.compareVersion(e,"2.25.4")>-1;this.setData({isShowNovelComp:t})},randomCheck:function(){S.globalData.randomCheckCount++,5===S.globalData.randomCheckCount&&a.apiSDK.request("https://portal-portm.sankuai.com/weapp/platform/style/marked.css").then((function(e){if(e&&"request:ok"===e.errMsg)return!0})).then((function(e){e&&(console.log("==========当前是否为内网环境",e),o.navigateTo({url:"/index/pages/auto-test/index"})),S.globalData.randomCheckCount=0}))},onClickCard:function(e){var t=e.detail&&e.detail.target&&e.detail.target.dataset&&e.detail.target.dataset.param||e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.param;if(t){var r=t.resourceId,i=t.index,s=t.text,o=t.sourceFrom,c=Math.floor(i/10)||0,l="recommand"===o?"b_group_resyle4x_mc":"b_group_gfcuvo1y_mc",u="recommand"===o?m:d;(0,n.recordAction)(u,{type:"navigate"});var h={};h.c_a3br2oqo={index:i,offset:c,title:s,bid:l,exchange_resource_id:r||"-999"};var p=getCurrentPages(),f=p[p.length-1];a.lxSDK.setTagWithCtx(f,"group",h),a.lxSDK.moduleClick(l,{index:i,offset:c,title:s,exchange_resource_id:r||"-999"},{cid:"c_a3br2oqo"})}},submitHandler:function(e){var t=this,r=e&&e.detail&&e.detail.target&&e.detail.target.dataset&&e.detail.target.dataset.param;if(r){this.onClickCard(e);var i=r.isSpecial,a=r.parameter,s=r.needLogin;i?"feedBack"===a&&function(){var e="/index/pages/h5/h5?",t=S.globalData,r=t.sysInfo;console.log(t);var i={accessToken:t.token||0,sysName:r.system.split(" ")[0],sysVer:r.system.split(" ")[1],appVer:r.SDKVersion,appName:"weixin",locCity:t.cityInfo?"".concat(t.cityInfo.id,"_").concat(t.cityInfo.name):"0_未知"},a="";Object.keys(i).forEach((function(e){a="".concat(a+e,"=").concat(i[e],"&")}));var s=encodeURIComponent("https://kf.dianping.com/csCenter/access/meituanpingtai_Meituanzhinengfuwu_portal_MT_XCX?".concat(a));e="".concat(e,"weburl=").concat(s),S.login((function(){o.navigateTo({url:e})}))}():s?S.login((function(){t.goToNextPage(r)})):this.goToNextPage(r)}},goToNextPage:function(e){e&&e.appId&&e.showHalfApp&&"2"===e.wxAppType?o.openEmbeddedMiniProgram({appId:e.appId,extraData:e.extraData,path:e.path,fail:function(e){try{getApp()&&getApp().mtlogger&&getApp().mtlogger.info({message:"min-page-openEmbeddedMiniProgram-fail",extraInfo:e})}catch(e){}}}):e&&e.target&&o.navigateTo({url:e.target,fail:function(e){console.log(e)}})},onCompRendered:function(e){var t=this;this.renderedComp=(this.renderedComp||[]).concat([e]);var r=f.every((function(e){return-1!==t.renderedComp.indexOf(e)})),i=this.properties.guideLayerData||{},a=i.highLightText,s=i.canShowGuide,n=i.targetUrl,o=i.imgUrl;r&&!u(p.mine)&&a&&s&&n&&o?this.getPosition(a):r&&this.emitLayerRendered()},getPosition:function(e){var t=this;this.isGettingPosition||(this.isGettingPosition=!0,this.createSelectorQuery().selectAll(".service-activity-icon").boundingClientRect((function(a){var s={},n=-1;a.forEach((function(t){t&&t.dataset&&t.dataset.param&&t.dataset.param.text===e&&(n=t.dataset.index,s=r(r({},s),t))}));var o=s||{},c=o.left,d=void 0===c?0:c,m=o.top,l=void 0===m?0:m,u=o.width,f=o.height;d>0&&l>0&&u&&f&&n<10?t.setData({highLightObj:s},(function(){t.isGettingPosition=!1,i.default.emit(h.refreshMineLayer,!0),v(p.mine,!0)})):(t.isGettingPosition=!1,t.emitLayerRendered())})).exec())},emitLayerRendered:function(){i.default.emit(h.mineLayerRendered)},getHalfStatus:function(){var e="";try{var t=S.globalData.sysInfo||o.getSystemInfoSync();return this.windowWidth=t.windowWidth,e=t&&t.SDKVersion,(S.compareVersion&&S.compareVersion("2.20.1",e))<=0}catch(e){return!1}},recommandSwiperChange:function(e){var t=e&&e.detail&&e.detail.current;this.setData({recommandsSwiperCurrent:t}),this.reportMV({sourceFrom:"recommands"})},recommandAnimationFinish:function(e){this.recommandsTransitionStatus=!1,this.setData({recommandsTransitionStatus:!1,recSliderLeft:this.recommandsSliderOffsets&&this.recommandsSliderOffsets[e.detail.current],recommandsSliderOffset:0})},servicesSwiperChange:function(e){var t=e&&e.detail&&e.detail.current;this.setData({servicesSwiperCurrent:t}),this.reportMV({sourceFrom:"services"})},servicesAnimationFinish:function(e){this.servicesTransitionStatus=!1,this.setData({servicesTransitionStatus:!1,serSliderLeft:this.servicesSliderOffsets[e.detail.current],servicesSliderOffset:0})},transition:function(e){var r=e&&e.detail&&e.detail.dx,i=e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.index,a=this.data&&this.data.services&&this.data.services.length,s=this.windowWidth||750,n=40/(a-1),o=e&&e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.name;if(r>0){if(i<a-1){var c=r/s,d=(c=(c=c>1?1:c)<-1?-1:c)*n;this.setData(t({},"".concat(o,"SliderOffset"),d))}}else if(i>0){var m=r/s,l=(m=(m=m>1?1:m)<-1?-1:m)*n;this.setData(t({},"".concat(o,"SliderOffset"),l))}this["".concat(o,"TransitionStatus")]||(this["".concat(o,"TransitionStatus")]=!0,this.setData(t({},"".concat(o,"TransitionStatus"),!0)))},arrayResolve:function(e,t){for(var r=[],i=0;i<t.length;i+=e)r.push(t.slice(i,i+e));return r},compareVersion:function(e,t){if("string"!=typeof e||"string"!=typeof t)return-1;e=e.split("."),t=t.split(".");for(var r=Math.max(e.length,t.length);e.length<r;)e.push("0");for(;t.length<r;)t.push("0");for(var i=0;i<r;i++){var a=parseInt(e[i]),s=parseInt(t[i]);if(a>s)return 1;if(a<s)return-1}return 0},reportMV:function(e){var t,r=this,i="";e&&e.sourceFrom&&(i=e.sourceFrom),t="services"===i?"b_group_gfcuvo1y_mv":"b_group_resyle4x_mv","services"===i?(this.servicesObserve=this.createIntersectionObserver({thresholds:[.7],observeAll:!0}),this.servicesObserve.relativeToViewport({bottom:0}).observe(".service-activity-icon",(function(e){var s=r.data["".concat(i,"SwiperCurrent")]||0,n=e&&e.dataset,o=n.index,c=n.param;if(!r.serviceReport||!r.serviceReport[o]){var d={exchange_resource_id:c&&c.resourceId,index:c&&c.index,offset:s,title:c&&c.text};a.lxSDK.moduleView(t,d,{cid:"c_a3br2oqo"}),r.serviceReport[o]=!0}}))):(this.commandsObserve=this.createIntersectionObserver({thresholds:[.7],observeAll:!0}),this.commandsObserve.relativeToViewport({bottom:0}).observe(".service-recommend-icon",(function(e){var s=r.data["".concat(i,"SwiperCurrent")]||0,n=e&&e.dataset,o=n.index,c=n.param;if(!r.recommandReport||!r.recommandReport[o]){var d={exchange_resource_id:c&&c.resourceId,index:c&&c.index,offset:s,title:c&&c.text};a.lxSDK.moduleView(t,d,{cid:"c_a3br2oqo"}),r.recommandReport[o]=!0}})))}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/index-mine-components/mt-mine-card-other-v2/index.js'});require("mtpt-async/index-mine-components/mt-mine-card-other-v2/index.js");$gwx17_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_11 || [];
function gz$gwx17_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loading-content'])
Z([a,[3,'background: '],[[7],[3,'backGround']]])
Z([[7],[3,'isReachBottom']])
Z([[2,'&&'],[[7],[3,'isclickSeeMore']],[[7],[3,'reachBottom']]])
Z([3,'clickToSeeMore'])
Z([3,'click-seemore'])
Z([3,'arrow'])
Z([3,'./arrow.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_11=true;
var x=['./mtpt-async/loading-content/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_11_1()
var xEF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,2,e,s,gg)){oFF.wxVkey=1
}
else if(_oz(z,3,e,s,gg)){oFF.wxVkey=2
var fGF=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var cHF=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(fGF,cHF)
_(oFF,fGF)
}
else{oFF.wxVkey=3
}
oFF.wxXCkey=1
oFF.wxXCkey=3
_(r,xEF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/loading-content/index.wxml'] = [$gwx17_XC_11, './mtpt-async/loading-content/index.wxml'];else __wxAppCode__['mtpt-async/loading-content/index.wxml'] = $gwx17_XC_11( './mtpt-async/loading-content/index.wxml' );
	;__wxRoute = "mtpt-async/loading-content/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/loading-content/index.js";define("mtpt-async/loading-content/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isReachBottom:{type:Boolean,vaule:!1},loadText:{type:String,value:"没有更多了"},isclickSeeMore:{type:Boolean,value:!1},reachBottom:{type:Boolean,value:!1},backGround:{type:String,value:"#FFFFFF"}},methods:{clickToSeeMore:function(){this.triggerEvent("clickToSeeMore")}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/loading-content/index.js'});require("mtpt-async/loading-content/index.js");$gwx17_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_12 || [];
function gz$gwx17_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'vtabs-feedflow'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'recTitle']],[[7],[3,'renderShowData']]],[[6],[[7],[3,'renderShowData']],[3,'length']]],[[2,'==='],[[6],[[6],[[7],[3,'this']],[3,'data']],[3,'scene']],[1,'wxMenu']]])
Z([[7],[3,'tplName']])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'tplName']],[1,'double']],[1,'new-single-container'],[1,'single-container']],[3,' \x27async-feed-container\x27 ']])
Z([a,[3,'rec-content__'],[[7],[3,'tabIndex']]])
Z([[2,'==='],[[7],[3,'tplName']],[1,'double']])
Z([3,'idx'])
Z([3,'listItem'])
Z([[7],[3,'renderShowData']])
Z(z[6])
Z([a,[3,'wrap_'],z[4][2],[3,'_'],[[7],[3,'idx']]])
Z([[2,'&&'],[[6],[[7],[3,'listItem']],[3,'length']],[[2,'==='],[[7],[3,'activeTab']],[[7],[3,'tabIndex']]]])
Z([[7],[3,'listItem']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'left']])
Z([3,'jumpTogo'])
Z([a,[3,'single-card '],[[2,'+'],[1,'single-card-'],[[7],[3,'tabIndex']]]])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'jumperUrl']])
Z([[9],[[8],'item',[[7],[3,'item']]],[[8],'clearAnimationFrame',[[7],[3,'clearAnimationFrame']]]])
Z([3,'discountV3'])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[6])
Z([a,z[10][1],z[4][2],z[10][3],z[10][4]])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'right']])
Z(z[15])
Z([a,z[16][1],z[16][2]])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[6])
Z([a,z[10][1],z[4][2],z[10][3],z[10][4]])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[15])
Z([a,z[16][1],z[16][2]])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'single'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'recTitle']],[[7],[3,'renderShowData']]],[[6],[[7],[3,'renderShowData']],[3,'length']]])
Z([[7],[3,'backGround']])
Z([3,'clickToSeeMore'])
Z([[7],[3,'isReachBottom']])
Z([[7],[3,'isclickSeeMore']])
Z([[7],[3,'loadText']])
Z([[7],[3,'reachBottom']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_12=true;
var x=['./mtpt-async/vtabs/vtabs-feedflow/index.wxml','./tpls/single/single','./tpls/discount/discount'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_12_1()
var oJF=e_[x[0]].i
_ai(oJF,x[1],e_,x[0],1,1)
_ai(oJF,x[2],e_,x[0],1,38)
var cKF=_n('view')
_rz(z,cKF,'class',0,e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,1,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,2,e,s,gg)){lMF.wxVkey=1
var tOF=_mz(z,'view',['class',3,'id',1],[],e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,5,e,s,gg)){ePF.wxVkey=1
var bQF=_n('view')
var oRF=_v()
_(bQF,oRF)
var xSF=function(fUF,oTF,cVF,gg){
var oXF=_n('view')
_rz(z,oXF,'class',10,fUF,oTF,gg)
var cYF=_v()
_(oXF,cYF)
if(_oz(z,11,fUF,oTF,gg)){cYF.wxVkey=1
var oZF=_v()
_(cYF,oZF)
var l1F=function(t3F,a2F,e4F,gg){
var o6F=_v()
_(e4F,o6F)
if(_oz(z,14,t3F,a2F,gg)){o6F.wxVkey=1
var x7F=_mz(z,'view',['bindtap',15,'class',1,'data-index',2,'data-jumpurl',3],[],t3F,a2F,gg)
var o8F=_v()
_(x7F,o8F)
var f9F=_oz(z,20,t3F,a2F,gg)
var c0F=_gd(x[0],f9F,e_,d_)
if(c0F){
var hAG=_1z(z,19,t3F,a2F,gg) || {}
var cur_globalf=gg.f
o8F.wxXCkey=3
c0F(hAG,hAG,o8F,gg)
gg.f=cur_globalf
}
else _w(f9F,x[0],1,892)
_(o6F,x7F)
}
o6F.wxXCkey=1
return e4F
}
oZF.wxXCkey=2
_2z(z,12,l1F,fUF,oTF,gg,oZF,'item','index','index')
}
else{cYF.wxVkey=2
}
cYF.wxXCkey=1
_(cVF,oXF)
return cVF
}
oRF.wxXCkey=2
_2z(z,8,xSF,e,s,gg,oRF,'listItem','idx','idx')
var oBG=_v()
_(bQF,oBG)
var cCG=function(lEG,oDG,aFG,gg){
var eHG=_n('view')
_rz(z,eHG,'class',25,lEG,oDG,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,26,lEG,oDG,gg)){bIG.wxVkey=1
var oJG=_v()
_(bIG,oJG)
var xKG=function(fMG,oLG,cNG,gg){
var oPG=_v()
_(cNG,oPG)
if(_oz(z,29,fMG,oLG,gg)){oPG.wxVkey=1
var cQG=_mz(z,'view',['bindtap',30,'class',1,'data-index',2,'data-jumpurl',3],[],fMG,oLG,gg)
var oRG=_v()
_(cQG,oRG)
var lSG=_oz(z,35,fMG,oLG,gg)
var aTG=_gd(x[0],lSG,e_,d_)
if(aTG){
var tUG=_1z(z,34,fMG,oLG,gg) || {}
var cur_globalf=gg.f
oRG.wxXCkey=3
aTG(tUG,tUG,oRG,gg)
gg.f=cur_globalf
}
else _w(lSG,x[0],1,1511)
_(oPG,cQG)
}
oPG.wxXCkey=1
return cNG
}
oJG.wxXCkey=2
_2z(z,27,xKG,lEG,oDG,gg,oJG,'item','index','index')
}
else{bIG.wxVkey=2
}
bIG.wxXCkey=1
_(aFG,eHG)
return aFG
}
oBG.wxXCkey=2
_2z(z,23,cCG,e,s,gg,oBG,'listItem','idx','idx')
_(ePF,bQF)
}
else{ePF.wxVkey=2
var eVG=_v()
_(ePF,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_n('view')
_rz(z,c2G,'class',40,xYG,oXG,gg)
var h3G=_v()
_(c2G,h3G)
if(_oz(z,41,xYG,oXG,gg)){h3G.wxVkey=1
var o4G=_v()
_(h3G,o4G)
var c5G=function(l7G,o6G,a8G,gg){
var e0G=_mz(z,'view',['bindtap',44,'class',1,'data-index',2,'data-jumpurl',3],[],l7G,o6G,gg)
var bAH=_v()
_(e0G,bAH)
var oBH=_oz(z,49,l7G,o6G,gg)
var xCH=_gd(x[0],oBH,e_,d_)
if(xCH){
var oDH=_1z(z,48,l7G,o6G,gg) || {}
var cur_globalf=gg.f
bAH.wxXCkey=3
xCH(oDH,oDH,bAH,gg)
gg.f=cur_globalf
}
else _w(oBH,x[0],1,2115)
_(a8G,e0G)
return a8G
}
o4G.wxXCkey=2
_2z(z,42,c5G,xYG,oXG,gg,o4G,'item','index','index')
}
else{h3G.wxVkey=2
}
h3G.wxXCkey=1
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=2
_2z(z,38,bWG,e,s,gg,eVG,'listItem','idx','idx')
}
ePF.wxXCkey=1
_(lMF,tOF)
}
var aNF=_v()
_(cKF,aNF)
if(_oz(z,50,e,s,gg)){aNF.wxVkey=1
var fEH=_mz(z,'loading-content',['backGround',51,'bind:clickToSeeMore',1,'isReachBottom',2,'isclickSeeMore',3,'loadText',4,'reachBottom',5],[],e,s,gg)
_(aNF,fEH)
}
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
aNF.wxXCkey=3
_(r,cKF)
oJF.pop()
oJF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/vtabs/vtabs-feedflow/index.wxml'] = [$gwx17_XC_12, './mtpt-async/vtabs/vtabs-feedflow/index.wxml'];else __wxAppCode__['mtpt-async/vtabs/vtabs-feedflow/index.wxml'] = $gwx17_XC_12( './mtpt-async/vtabs/vtabs-feedflow/index.wxml' );
	;__wxRoute = "mtpt-async/vtabs/vtabs-feedflow/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/vtabs/vtabs-feedflow/index.js";define("mtpt-async/vtabs/vtabs-feedflow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var i=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),s=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),r=require("../../../utils/load-sub-package.js"),n=require("../../../utils/pt-report.js"),c=require("../config.js"),o=require("../utils.js"),h=["mge","_iUrl","_id","_style","_type"],d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,l=require("../feedflow.js").getFeedData,g=new o.ModuleViewObserver({thresholds:[.7],observeAll:!0,lxSDK:s.lxSDK}),f=require("../../../utils/find-page.js").findPage,u=getApp();Component({externalClasses:["async-feed-container","async-feed-left","async-feed-right"],properties:{tabIndex:{type:Number,value:0},activeTab:{type:Number,value:0},tabKey:{type:String,value:""},reachBottom:{type:Boolean,value:!1},feedName:{type:String,value:""},feedType:{type:String,value:""},tplName:{type:String,value:""},scene:{type:String,value:""}},data:{renderShowData:[],recTitle:"",pageHeightArr:[],clearAnimationFrame:!1},observers:{reachBottom:function(e){this.onBottomChange(e)},needFeedRefresh:function(e){this.onNeedFeedRefresh(e)}},pageLifetimes:{show:function(){this.data.clearAnimationFrame&&this.setData({clearAnimationFrame:!1})},hide:function(){this.setData({clearAnimationFrame:!0})}},lifetimes:{attached:function(){var e=this;if(this.tempData=[],this.lastSliceLen=0,this.pageIndex=0,this.feedStatus=new o.FeedStatus,this.data.feedName&&c.feedConfig){var t=c.feedConfig[this.data.feedName]||{};this.feedType=this.data.feedType||t.feedType,this.tplName=this.data.tplName||t.tplName,this.scene=this.data.scene||t.scene,this.tabKey=this.data.tabKey||t.tabKey,this.tabIndex=this.data.tabIndex||t.tabIndex,this.activeTab=this.data.activeTab||t.activeTab,this.backGround="fenleiFeed"===this.data.feedName?"#FFFFFF":"#F4F4F4"}this.feedName=this.data.feedName||"fenleiFeed",this.pageArr=[],this.setData({tplName:this.tplName,feedType:this.feedType,tabIndex:this.tabIndex,tabKey:this.tabKey,activeTab:this.activeTab,backGround:this.backGround}),this.maxFirstScreenNum=0,this.oldCityId=u&&u.globalData&&u.globalData.cityInfo&&u.globalData.cityInfo.id,this.intersectionObserverArr=[],(0,r.reportComponentMounted)("mtpt-async","index/pages/tabs/index","vtabs-feedflow"),this.tabRecDataCb=function(t){e.onTabFeedDataChange(t)},i.default.on("emitTabRecData",this.tabRecDataCb),this.init()},detached:function(){this.tabRecDataCb&&i.default.off("emitTabRecData",this.tabRecDataCb),this.tabReachBottomCb&&i.default.off("emitTabReachBottom",this.tabReachBottomCb),g&&g.unobserver(),this.clearInterSectionObserverArr(this.intersectionObserverArr),this.setData({clearAnimationFrame:!0})}},methods:{init:function(){this.feedStatus.recParams={tab:this.data.tabKey,scene:this.scene},this.oldCityId||(this.oldCityId=u&&u.globalData&&u.globalData.cityInfo&&u.globalData.cityInfo.id),this.info=u&&u.globalData&&u.globalData.cityInfo,this.info&&this.info.id&&this.oldCityId&&this.info.id!==this.oldCityId?(this.oldCityId=this.info.id,this.data.tabFeedData={currentSelected:null,renderData:null,recTitle:null,clear:!0},this.feedStatus.clearStatus(),this.feedStatus.recParams={tab:this.data.tabKey,scene:this.scene},this.getFeedDataCase({detail:{eventFrom:"loadPage",key:this.feedStatus&&this.feedStatus.recParams&&this.feedStatus.recParams.tab}})):this.getFeedDataCase({detail:{eventFrom:"loadPage",key:this.feedStatus&&this.feedStatus.recParams&&this.feedStatus.recParams.tab}})},onRecChange:function(e,t,a){this.data.tabKey===e&&this.setRenderShowData(t,a)},setRenderShowData:function(e,t){var i,s=this,r=this.data.renderShowData,n=this.tempData.length,c=r.length,h=e.length;e.forEach((function(e,t){var a=e.mainMessage,i=void 0===a?"":a,r=e.mainMessage2,c=void 0===r?"":r,h=(e.subMessage,e.priceText),d=void 0===h?"":h,l=(e.subTitle2,e.subTitle3,e.subTitle4,e.mge),g=void 0===l?{}:l,f=e.title,u=void 0===f?"":f,m=e.tags;switch(e.index=n+t,"double"===s.data.tplName&&(e.left=e.index%2==0?1:0,e.right=e.index%2==0?0:1),e.fromYX="SKU_YOUXUAN"===e._from,e.fromTgoods="SKU_MALL"===e._from,e.fromDaocanDeal="DAOCAN_DEAL"===g.apiType,e.recReasonType){case"bangdan":e.recType="typeA";break;case"price":case"tags":e.recType="typeB";break;case"ugc":case"ugc_aggr":case"user_behavior":e.recType="typeC"}switch(e.tags=[],m&&m.forEach((function(t){t&&t.ts?e.ts=t.ts:t&&!t.ts&&t.text&&t.text.length<11&&e.tags.push(t.text)})),e.imageTag){case"到店自取":e.imgTagSrc="https://p1.meituan.net/travelcube/1371d5a595003306d5d70cb7172c656a3876.png";break;case"门店自提":e.imgTagSrc="https://p0.meituan.net/travelcube/e6ebf8d99d5e438404f054ece2fc78633324.png";break;case"快递到家":e.imgTagSrc="https://p0.meituan.net/travelcube/80bf2e03cd8e355d33a40419a7a930a15123.png";break;case"配送上门":e.imgTagSrc="https://p0.meituan.net/travelcube/88eb74474b004a63da902205e0f387b53694.png";break;case"次日自提":e.imgTagSrc="https://p1.meituan.net/travelcube/d3e22d2f8f02c25318198b470f42628c3841.png";break;case"后日自提":e.imgTagSrc="https://p0.meituan.net/travelcube/ccbc309fa3fdfaee4e4045d4c6e778663216.png";break;case"外卖":e.imgTagSrc="https://p0.meituan.net/travelcube/4e394d4b60c0e36fd783039c11af22ac3056.png";break;case"美团买药":e.imgTagSrc="https://p0.meituan.net/travelcube/577e9c43c8345aa11a373ac06e0eb01c3419.png"}e.imgTagSrc&&(e.imgTagSrc=e.imgTagSrc&&(0,o.formatImg)(e.imgTagSrc,120,40)),e.shopIcon&&(e.shopIcon=(0,o.formatImg)(e.shopIcon,30,30)),g.apiType&&("WAIMAI_POI"===g.apiType?e.apiTypeNew="点外卖":"POI_DAOCAN"===g.apiType||"DAOCAN_DEAL"===g.apiType?e.apiTypeNew="到店吃":e.apiTypeNew=""),u.includes("<font>")&&(e.richTitle=(0,o.formatRichTitle)(u)),e.priceText=i.length+c.length>5&&!c.includes(".")?"":d,s.tempData.push(e)})),i=this.tempData.slice(this.lastSliceLen,this.lastSliceLen+h),this.lastSliceLen+=h;var d=this.simplifyData(i);this.setData(a(a({},"renderShowData[".concat(c,"]"),d),"recTitle",t),(function(){var e="double"===s.data.tplName;s.handleBothRender(e,c,d),s.pageIndex+=1;var t=s.data.tabKey,a=s.data.feedName;g.observe(s,t,".single-card-".concat(s.data.tabIndex),s.tempData,a)}))},simplifyData:function(e){if(e&&e.length)return e.map((function(e){e.mge,e._iUrl,e._id,e._style,e._type;return t(e,h)}))},jumpTogo:function(e){(0,n.recordAction)("tabs_feed_click",{type:"navigate"}),this.goToDetail(e,this.tempData)},goToDetail:function(e,t){var a=e.currentTarget&&e.currentTarget.dataset,i=a.index,s=a.jumpurl,r=t[i]||{},n=r.mge&&r.mge.area||-999,c=r._from||-999,h=this.data.banner&&this.data.banner.resourceId||-999,l=r.mge&&r.mge.globalid,g=r._id,m=(new Date).getTime()-u.globalData.recommandReqTime,p=r.mge&&r.mge.position,b=this.data.tabKey,v=r.templateName,y=r.mge,S=r._type,D=0,T=r.mge.transmitTrace_buName;switch(r.mge&&r.mge.item_type){case"POI_WAIMAI":case"POI_SHANGOU":case"POI_LVYOU":D=3;break;case"DEAL_DAOCAN":case"DEAL_DAOZONG":case"DEAL_GROUP":D=4;break;case"SKU_MALL":D=5;break;default:D=0}var I=i<=this.maxFirstScreenNum?0:1;"fenleiFeed"===this.feedName&&o.recMCReport.call(f(this),{adname:-999,area:n,dtype:c,exchange_resource_id:h,global_id:l,id:g,index:i,item_id:-999,item_index:-999,item_type:-999,load_timestamp:m,position:p,title:b,template_name:v,trace:y,type:S}),this.triggerEvent("clickCardEvent",{contentType:D,id:g,dtype:c,bu:T,itemIndex:i,exposureType:I,trace:y}),d.navigateTo({url:s})},checkHeightAndFormatPos:function(e,t,i,s){var r=this,n=this.createSelectorQuery().in(this),c=e;n.selectAll(".same").boundingClientRect((function(e){var n=e;if(n&&n[0]&&n[1]){var o=n[0].height,h=n[1].height;if(c[c.length-1].index<=3)return;o-h>240?(c[c.length-1].right=1,c[c.length-1].left=0,r.setData(a({},"renderShowData[".concat(t,"]"),c))):h-o>240&&(c[c.length-1].right=0,c[c.length-1].left=1,r.setData(a({},"renderShowData[".concat(t,"]"),c))),r.checkPageShowStatus(c,i,s)}})).exec()},checkPageShowStatus:function(e,t,a){var i=this,s=arguments.length>3&&void 0!==arguments[3]&&arguments[3];this.createSelectorQuery().in(this).selectAll(".wrap_".concat(a,"_").concat(t)).boundingClientRect((function(r){var n=r;if(s&&n&&n[0]||!s&&n&&n[0]&&n[1]){var c=s?{left:n[0].height,data:e}:{left:n[0].height,right:n[1].height,data:e};i.pageArr[t]=c,i.observePageChange(t,a,s)}})).exec()},observePageChange:function(e,t){var i=this,s=arguments.length>2&&void 0!==arguments[2]&&arguments[2],r=u.globalData.sysInfo&&u.globalData.sysInfo.windowHeight||d.getSystemInfoSync().windowHeight;this.createIntersectionObserver({}).relativeToViewport({top:3*r,bottom:3*r}).observe(".wrap_".concat(t,"_").concat(e),(function(t){if(i.tabIndex===i.activeTab){var r=i.pageArr[e];if(r)if(t.intersectionRatio<=0){var n=s?{left:r.left}:{left:r.left,right:r.right};i.setData(a(a({},"pageHeightArr[".concat(e,"]"),n),"renderShowData[".concat(e,"]"),[]))}else i.setData(a({},"renderShowData[".concat(e,"]"),r.data))}}))},handleBothRender:function(e,t,a){e?this.checkHeightAndFormatPos(a,t,this.pageIndex,this.data.tabIndex):this.checkPageShowStatus(a,this.pageIndex,this.data.tabIndex,!0)},clearInterSectionObserverArr:function(e){e&&e.length&&e.forEach((function(e){e&&e.disconnect&&e.disconnect()}))},onTabFeedDataChange:function(e){e.currentSelected&&e.renderData&&this.onRecChange(e.currentSelected,e.renderData,e.recTitle),e.clear&&(this.tempData=[],this.lastSliceLen=0,this.pageIndex=0,this.setData({banner:{},renderShowData:[],recTitle:"",pageHeightArr:[]}),this.clearInterSectionObserverArr(this.intersectionObserverArr))},showToast:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"none",a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:2e3;d.showToast({title:e,icon:t,duration:a})},getFeedDataCase:function(e){var t=e&&e.detail&&e.detail.eventFrom,a=e&&e.detail&&e.detail.key;switch(t){case"reachBottom":if(a&&this.feedStatus&&this.feedStatus.isReachBottom)return;break;case"changeTab":break;case"preload":if(a&&this.feedStatus&&this.feedStatus.isReachBottom)return}a&&this.feedStatus&&this.feedStatus.gettingData||"fenleiFeed"===this.data.feedName&&this.data.tabIndex!==this.data.activeTab||l.call(this,{detail:{eventFrom:t,key:a}})},onBottomChange:function(e){if(e){this.feedStatus&&this.feedStatus.isclickSeeMore&&this.triggerEvent("exposureSeeMoreEvent");var t=this.data.tabKey;this.getFeedDataCase({detail:{eventFrom:"reachBottom",key:t}})}},clickToSeeMore:function(){this.triggerEvent("clickSeeMoreEvent"),this.feedStatus.reqNum=0,this.getFeedDataCase({detail:{eventFrom:"preload",key:this.feedStatus&&this.feedStatus.recParams&&this.feedStatus.recParams.tab}})}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/vtabs/vtabs-feedflow/index.js'});require("mtpt-async/vtabs/vtabs-feedflow/index.js");$gwx17_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_13 || [];
function gz$gwx17_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_13=true;
var x=['./mtpt-async/wallet-components/ehc-biz-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_13_1()
var hGH=_n('slot')
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/wallet-components/ehc-biz-container/index.wxml'] = [$gwx17_XC_13, './mtpt-async/wallet-components/ehc-biz-container/index.wxml'];else __wxAppCode__['mtpt-async/wallet-components/ehc-biz-container/index.wxml'] = $gwx17_XC_13( './mtpt-async/wallet-components/ehc-biz-container/index.wxml' );
	;__wxRoute = "mtpt-async/wallet-components/ehc-biz-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/wallet-components/ehc-biz-container/index.js";define("mtpt-async/wallet-components/ehc-biz-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../ehc-basic-api/index.js").ehcConfig;Component({createdDate:null,lifetimes:{created:function(){e().global.moduleTime.enable&&(this.createdDate=Date.now())},ready:function(){if(e().global.moduleTime.enable){console.log("ehcConfig: report module load time!");var o=Date.now()-this.createdDate;getApp().owl.pageSpeed.addPoint({position:30,duration:o})}}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/wallet-components/ehc-biz-container/index.js'});require("mtpt-async/wallet-components/ehc-biz-container/index.js");$gwx17_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_14 || [];
function gz$gwx17_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'imageError'])
Z([[7],[3,'src']])
Z(z[1])
Z([[7],[3,'imageStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_14=true;
var x=['./mtpt-async/wallet-components/ehc-biz-img/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_14_1()
var cIH=_mz(z,'image',['binderror',0,'data-src',1,'src',1,'style',2],[],e,s,gg)
_(r,cIH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/wallet-components/ehc-biz-img/index.wxml'] = [$gwx17_XC_14, './mtpt-async/wallet-components/ehc-biz-img/index.wxml'];else __wxAppCode__['mtpt-async/wallet-components/ehc-biz-img/index.wxml'] = $gwx17_XC_14( './mtpt-async/wallet-components/ehc-biz-img/index.wxml' );
	;__wxRoute = "mtpt-async/wallet-components/ehc-biz-img/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/wallet-components/ehc-biz-img/index.js";define("mtpt-async/wallet-components/ehc-biz-img/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../ehc-basic-api/index.js").ehcConfig,e=getApp();Component({properties:{src:String,imageStyle:String},methods:{imageError:function(o){if(console.log("ehcConfig: image error as download"),r().global.imageError.enable&&r().imageDetail.downloadFlag){var a=o.currentTarget.dataset.src;e.owl.error.pushError({category:"resourceError",sec_category:"信息化入口图片资源异常",level:"error",content:String(a),tags:{601:0}},!0)}}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/wallet-components/ehc-biz-img/index.js'});require("mtpt-async/wallet-components/ehc-biz-img/index.js");$gwx17_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_15 || [];
function gz$gwx17_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'intoWallet'])
Z([3,'wallet-title-wallet'])
Z([3,'width: 34rpx; height: 34rpx; align-self: center;'])
Z([3,'https://p0.meituan.net/scarlett/ba85abcb33ab110f91b8760bbd293a64832.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_15=true;
var x=['./mtpt-async/wallet-components/wallet-wx/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_15_1()
var lKH=_n('ehc-biz-container')
var aLH=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var tMH=_mz(z,'ehc-biz-img',['imageStyle',2,'src',1],[],e,s,gg)
_(aLH,tMH)
_(lKH,aLH)
_(r,lKH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtpt-async/wallet-components/wallet-wx/index.wxml'] = [$gwx17_XC_15, './mtpt-async/wallet-components/wallet-wx/index.wxml'];else __wxAppCode__['mtpt-async/wallet-components/wallet-wx/index.wxml'] = $gwx17_XC_15( './mtpt-async/wallet-components/wallet-wx/index.wxml' );
	;__wxRoute = "mtpt-async/wallet-components/wallet-wx/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtpt-async/wallet-components/wallet-wx/index.js";define("mtpt-async/wallet-components/wallet-wx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,a=require("../ehc-basic-api/index.js"),n=a.ehcRequest,l=a.ehcNavigateTo,c=require("../../../npm/@mtfe/mt-weapp-sdks/index.js").event,m=getApp(),u={bizEntrances:[{appId:"wx4776c3f20eab8bc4",bizId:32,bubbleText:"",bubbleTraceId:"",digital:"20",digitalUnit:"万",itemIndex:0,jumpType:5,link:"/pages/landing/index",more:{bizId:"32"},showRedDot:!1,subTitle:"最高可借",title:"借钱",traceId:"",uniqueFrom:""},{appId:"",bizId:78,bubbleText:"",bubbleTraceId:"",digital:"0.01",digitalUnit:"元",itemIndex:1,link:"https://npay.meituan.com/resource/ibalance/index.html?scene=wechat_applet_home&active_tab=bonus",more:{bizId:"78"},showRedDot:!1,subTitle:"最低可领",title:"立减金",traceId:"",uniqueFrom:""},{appId:"",bizId:41,bubbleText:"",bubbleTraceId:"",digital:"1",digitalUnit:"笔",itemIndex:2,link:"/fup-cashback/pages/index-v3/index?from=weixin_sikengwei_bibifan",more:{bizId:"41"},showRedDot:!1,subTitle:"最低可领",title:"下单有返利",traceId:"",uniqueFrom:""}],bubbleText:"",more:{},walletMainPageLink:"/fup-wallet/pages/index-v4/index?from=mine_qianbaorukou_qianbao",walletRetSpot:!1,walletSubTitle:"进入钱包"};Component({data:{wallet:{},hide:!0},attached:function(){var e=this;console.log("fup-wallet-entry-static"),m.login().then((function(){e.request()}))},pageLifetimes:{show:function(){this.request()}},methods:{request:(e=i(t().mark((function e(){var i,a,l;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this,e.prev=1,e.next=4,Promise.all([new Promise((function(e){var t=m.globalData||{},r=t.token,i=t.uuid;t.userId,e({token:r||"",nb_uuid:i})})),new Promise((function(e){try{e({nb_appversion:m.version,nb_app:"wechatmini-group"})}catch(t){e({nb_appversion:"-999"})}})),m.getLocation().then((function(e){return{nb_location:e.latitude+"_"+e.longitude}})).catch((function(){return{nb_location:"-999"}})),m.getCityInfo().then((function(e){return{nb_ci:e.id}})).catch((function(){return{nb_ci:-1}})),o.getSystemInfo().then((function(e){return e?{nb_osversion:e.system,nb_platform:"ios"===e.platform?"iphone":e.platform,nb_device_model:e.model}:{nb_osversion:"-999",nb_platform:"-999",nb_device_model:"-999"}})).catch((function(){return{nb_osversion:"-999",nb_platform:"-999",nb_device_model:"-999"}}))]);case 4:a=e.sent,l=a.reduce((function(e,t){return r(r({},e),t)})),n({url:"https://npay.meituan.com/conch/flow/mypage-wallet-info",method:"POST",data:l,header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){if(e&&200===e.statusCode){var t=e.data,r=t.data;"success"===t.status?(i.setData({wallet:JSON.parse(r),hide:!1},(function(){c.emit("mine_page_rendered","wx_wallet")})),i.lxReport(JSON.parse(r))):i.showDefaultData()}else i.showDefaultData()},fail:function(e){i.showDefaultData(),console.log(e&&e.message)}}),e.next=13;break;case 9:e.prev=9,e.t0=e.catch(1),i.showDefaultData(),console.log("error:",e.t0);case 13:case"end":return e.stop()}}),e,this,[[1,9]])}))),function(){return e.apply(this,arguments)}),showDefaultData:function(){this.setData({wallet:u,hide:!1},(function(){c.emit("mine_page_rendered","wx_wallet")}))},formatWalletUrl:function(e){return e&&e.includes("/fup-wallet/")?e:"/fup-wallet/pages/index-v2/index"},findPage:function(e){if(e&&e.route)return e;if(e&&e.selectOwnerComponent){var t=e.selectOwnerComponent();return this.findPage(t)}return{route:""}},intoWallet:function(){var e=this.data.wallet,t=e.more&&e.more.configId,r=e.encryptedUserId,i=this.formatWalletUrl(e.walletMainPageLink);t&&r&&n({url:"https://npay.meituan.com/conch/flow/config/click",method:"POST",data:{encryptedUserId:r,configId:t,clickArea:"group_wallet_newgroupapp_wallet_resource"},header:{"content-type":"application/x-www-form-urlencoded"},success:function(){},fail:function(e){console.log(e)}});var o=this.findPage(this).route,a={activity_id:e.more&&e.more.activityId||"-999",config_id:e.more&&e.more.configId||"-999",activity_from:e.more&&e.more.activityFrom||"-999",display_name:e.walletSubTitle,forward_url:o+"_"+i,fin_biz:"fup",pos_id:e.more&&e.more.walletPosId||"-999",ad_id:e.more&&e.more.ad_id||"-999",campaign_id:e.more&&e.more.walletCampaignId||"-999",biz_id:e.more&&e.more.bizId||"-999",utm_source:e.more&&e.more.utm_source||"-999",campaign_platform:e.more&&e.more.walletCampaignPlatform||"-999",jw_trace_id:e.more&&e.more.walletJwTraceId||"-999"};m.lx.moduleClick("b_group_vbcrygq8_mc",a),m.globalData&&m.globalData.token&&m.globalData.userId?l({url:i}):m.login().then((function(){var e=m.globalData||{},t=e.token,r=e.userId;console.log("userId::",r),t&&l({url:i})}))},gotoH5:function(e){var t=this.data.wallet,r=(t.bizEntrances||[]).find((function(t){return t.itemIndex===e.currentTarget.dataset.itemIndex}));if(r){var i=this.getUtmSourceFromUrl(r.link||""),a={item_index:r.itemIndex,activity_id:r.more&&r.more.activityId||"-999",amount:r.digital+r.digitalUnit,config_id:r.more&&r.more.configId||"-999",activity_from:r.more&&r.more.activityFrom||"-999",display_name:r.title,forward_url:r.link,sub_title:r.subTitle,fly_text:r.bubbleText||"-999",fin_biz:"fup",pos_id:r.more&&r.more.pos_id||"-999",ad_id:r.more&&r.more.ad_id||"-999",campaign_id:r.more&&r.more.campaign_id||"-999",biz_id:r.more&&r.more.bizId||"-999",utm_source:(r.more&&r.more.utm_source?r.more.utm_source:i)||"-999",campaign_platform:r.more&&r.more.campaign_platform||"-999",jw_trace_id:r.more&&r.more.trace_id||"-999"};m.lx.setTag("group",{c_a3br2oqo:Object.assign({bid:"b_group_24ykysxj_mc"},a)}),m.lx.moduleClick("b_group_24ykysxj_mc",a)}else console.log("can not find wallet data");var c=e.currentTarget.dataset.bizId,u=r.bubbleText||"",d=r.bubbleType||"",s=r.bubbleExpireDays||"",p=t.encryptedUserId,_=r.more&&r.more.configId;if(_&&p&&n({url:"https://npay.meituan.com/conch/flow/config/click",method:"POST",data:{encryptedUserId:p,configId:_,clickArea:"group_wallet_newgroupapp_wechatmini_bizEntry"},header:{"content-type":"application/x-www-form-urlencoded"},success:function(){},fail:function(e){console.log(e)}}),u&&c&&p){var b={encryptedUserId:p,bubbleType:d,bizId:c,app:"wechatmini-group"};3==d&&(b.bubbleText=u,b.bubbleExpireDays=s||""),n({url:"https://npay.meituan.com/conch/flow/bubble/click",method:"POST",data:b,header:{"content-type":"application/x-www-form-urlencoded"},success:function(){console.log("点消接口调用成功")},fail:function(e){console.log(e&&e.message)}})}var f=function(){var t=e.currentTarget.dataset.url,i=e.currentTarget.dataset.appId,a=function(){var e="";try{var t=m.globalData.sysInfo||o.getSystemInfoSync();return e=t&&t.SDKVersion,m.compareVersion("2.20.1",e)<=0}catch(e){return!1}}();console.log("wqs--------currentCard",r),console.log("wqs--------currentCard.jumpType",r.jumpType),console.log("wqs--------currentCard.weburl",t),i?r&&5==+r.jumpType&&a?o.openEmbeddedMiniProgram({appId:i,path:t}):o.navigateToMiniProgram({appId:i,path:t}):t.indexOf("http")>=0||t.indexOf("https")>=0?l({url:"/index/pages/h5/h5?f_token=1&f_userId=1&weburl="+encodeURIComponent(t)}):l({url:t})};m.globalData&&m.globalData.token&&m.globalData.userId?f():m.login().then((function(){f()}))},lxReport:function(e){for(var t=e.bizEntrances||[],r=0;r<t.length;r++){var i=this.getUtmSourceFromUrl(t[r].link||""),o={item_index:t[r].itemIndex,activity_id:t[r].more&&t[r].more.activityId||"-999",amount:t[r].digital+t[r].digitalUnit,config_id:t[r].more&&t[r].more.configId||"-999",activity_from:t[r].more&&t[r].more.activityFrom||"-999",display_name:t[r].title,forward_url:t[r].link,sub_title:t[r].subTitle,fly_text:t[r].bubbleText||"-999",fin_biz:"fup",pos_id:t[r].more&&t[r].more.pos_id||"-999",ad_id:t[r].more&&t[r].more.ad_id||"-999",campaign_id:t[r].more&&t[r].more.campaign_id||"-999",biz_id:t[r].more&&t[r].more.bizId||"-999",utm_source:(t[r].more&&t[r].more.utm_source?t[r].more.utm_source:i)||"-999",campaign_platform:t[r].more&&t[r].more.campaign_platform||"-999",jw_trace_id:t[r].more&&t[r].more.trace_id||"-999"};m.lx.moduleView("b_group_24ykysxj_mv",o)}var a=this.findPage(this).route,n=this.formatWalletUrl(e.walletMainPageLink),l={activity_id:e.more&&e.more.activityId||"-999",config_id:e.more&&e.more.configId||"-999",activity_from:e.more&&e.more.activityFrom||"-999",display_name:e.walletSubTitle,forward_url:a+"_"+n,fin_biz:"fup",pos_id:e.more&&e.more.walletPosId||"-999",ad_id:e.more&&e.more.ad_id||"-999",campaign_id:e.more&&e.more.walletCampaignId||"-999",biz_id:e.more&&e.more.bizId||"-999",utm_source:e.more&&e.more.utm_source||"-999",campaign_platform:e.more&&e.more.walletCampaignPlatform||"-999",jw_trace_id:e.more&&e.more.walletJwTraceId||"-999"};m.lx.moduleView("b_group_vbcrygq8_mv",l)},getUtmSourceFromUrl:function(e){if(!e)return"";var t=e.match(/utm_source=(\S*)/),r=(t&&t[1]||"").match(/(^.*?)(&|$)/);return r&&r[1]||""}}});
},{isPage:false,isComponent:true,currentFile:'mtpt-async/wallet-components/wallet-wx/index.js'});require("mtpt-async/wallet-components/wallet-wx/index.js");